
import { get_event_by_id } from './../../../helpers/get_event_by_id.js';

import { get_one_gridEvent_releasesList_for_statistycs } from './get_one_gridEvent_releasesList_for_statistycs.js'

export class SSRE_StatistycsClass {

    constructor(){
        
        this.tree = {};
        // this.categoryTree = {};
        // this.eventsTree = {};
        // this.filesTree = {};



        this.CreateTreeFromList = this.CreateTreeFromList.bind(this);
        this.GetFilesTree = this.GetFilesTree.bind(this);
        this.GetEventsTree = this.GetEventsTree.bind(this);
        this.GetCategoryTree = this.GetCategoryTree.bind(this);



        


        


    }

    CreateTreeFromList( list ){

        /*
            Здесь надо бы собирать всю статистику по расписанию, но, пока, здесь прописано только получение данных о файлах.
            Если добавлять функционал по данным статистики, то только сюда
        */

        let tree = {};

        for( let i = 0; i < list.length; i++ ){
            let { eventId, startTime, releases, cutPart } = list[ i ].GetData();

            let eventData = get_event_by_id( eventId );
            if( eventData ){
                let { category_id } = eventData;

                if( tree[ category_id ] ){}else{ tree[ category_id ] = {}; };
                if( tree[ category_id ][ eventId ] ){}else{ 
                    tree[ category_id ][ eventId ] = {
                        cutPart,
                        startTime,
                        releases: [],
                    };
                };

                let releasesList = get_one_gridEvent_releasesList_for_statistycs( releases );

                for( let index = 0; index < releasesList.length; index++ ){
                    tree[ category_id ][ eventId ].releases.push( releasesList[ index ] );
                };

            }else{
                console.error( 'Какого-то хрена при чтении статистики в SSRE_StatistycsClass нет данных о событии' );
                console.error( list[ i ] );
            };
        };

        this.tree = tree;

    }

    GetFilesTree(){
        let result = {};
        let obj = {};
        for( let categoryId in this.tree ){
            for( let eventId in this.tree[ categoryId ] ){
                let { releases } = this.tree[ categoryId ][ eventId ];
                for( let i = 0; i < releases.length; i++ ){
                    let { releaseName } = releases[ i ];
                    if( obj[ releaseName ] ){}else{
                        obj[ releaseName ] = [];
                    };
                    obj[ releaseName ].push( structuredClone( releases[ i ] ) );
                };
            };
        };

        for( let releaseName in obj ){
            let list = obj[ releaseName ];
            let arr = list.sort( ( a, b ) => {
                if( a.startTime > b.startTime ){
                    return 1;
                }else{
                    return -1;
                };
            } );
            result[ releaseName ] = arr;
            
        };

        return result;

    }

    GetEventsTree(){
        let result = {};
        for( let categoryId in this.tree ){
            for( let eventId in this.tree[ categoryId ] ){
                result[ eventId ] = structuredClone( this.tree[ categoryId ][ eventId ] );
            };
        };

        return result;
    }

    GetCategoryTree(){
        let result = structuredClone( this.tree );
        return result;
    }
}