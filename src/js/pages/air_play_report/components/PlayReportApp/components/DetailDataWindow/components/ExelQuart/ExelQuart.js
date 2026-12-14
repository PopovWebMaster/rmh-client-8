

import React, { useEffect, useState, useRef } from "react";
import { useSelector, useDispatch } from 'react-redux';

import { selectorData as playReportSlice, setResultPointsSec } from './../../../../../../../../redux/playReportSlice.js';

import './ExelQuart.scss';


import { convert_ms_to_time } from './../../../../../../../../helpers/convert_ms_to_time.js';
// import { Points } from './components/Points/Points.js';
// import { AWInputDuration }  from './../../../../../../../../components/AlertWindowContainer/AWInputDuration/AWInputDuration.js';

const ExelQuartComponent = ( props ) => {

    let {
        filteredList,
        resultPointsSec,
        detailDataIsActive,
        entireList,

        playReport,

    } = props;

    let [ val, setVal ] = useState( '' );


    let [ list, setList ] = useState( [] );

    console.dir( 'playReport' );
    console.dir( playReport );

    let resText = useRef();





    useEffect( () => {

        let obj = {};
        let duration = 0;
        let count = 0;
        for( let i = 0; i < entireList.length; i++ ){
            let YYYY_MM_DD = entireList[ i ].date.YYYY_MM_DD;
            let ms = entireList[ i ].date.ms;
            obj[ YYYY_MM_DD ] = ms;

            if( entireList[ i ].type === "movie" ){

                duration = Math.round( entireList[ i ].fileDuration.ms/1000 );

                count++;
                
            }
        };
        let arr = [];
        for( let key in obj ){
            arr.push( {
                YYYY_MM_DD: key,
                ms: obj[ key ],
            } );
        };
        let arr_sort = arr.sort( function( a, b ){ 
            return a.ms < b.ms? -1: 1; 
        });
        let days_list = [];
        for( let i = 0; i < arr_sort.length; i++ ){
            days_list.push( arr_sort[i].YYYY_MM_DD );
        };

        const replase_tire = ( str ) => {
            let arr = str.split( '-' );
            return `${arr[2]}.${arr[1]}.${arr[0]}`;
        }

        if( days_list[ 0 ] ){
            let data_from = replase_tire( days_list[ 0 ] );
            let data_to = replase_tire( days_list[ days_list.length - 1 ] );


            setVal( `${data_from}\t${data_to}\t${duration}\t\t${count}` );

            
            

        }


    }, [ entireList ] );

    //   textarea.select()

    const click = () => {
        resText.current.select();

    };


    return (

        <div className = 'DDW_ExelQuart'>

            <textarea   
                className = ''
                ref = { resText }
                value = { val }
                rows = { 5 }
                onChange = { () => {} }
                onClick = { click }
            />


            
        </div>
        
    )

};


export function ExelQuart( props ){

    const playReport = useSelector( playReportSlice );
    const dispatch = useDispatch();

    return (
        <ExelQuartComponent
            { ...props }
   

            filteredList = { playReport.filteredList }
            resultPointsSec = { playReport.resultPointsSec }
            detailDataIsActive = { playReport.detailDataIsActive }

            entireList = { playReport.entireList }

            playReport = { playReport }




            // setAditionalSpecialWindowIsOpen = { ( val ) => { dispatch( setAditionalSpecialWindowIsOpen( val ) ) } }
            setResultPointsSec = { ( val ) => { dispatch( setResultPointsSec( val ) ) } }


        />
    );


}
