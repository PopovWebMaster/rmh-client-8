// DownloadNamesTXT


import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';

import './DownloadNamesTXT.scss';

import { selectorData as airFilesSlice } from './../../../../../../redux/airFilesSlice.js';

import { FilterButtonContainer } from './../FilterButtonContainer/FilterButtonContainer.js';

// import { set_air_files_to_store } from './../../../../vendors/set_air_files_to_store.js';

import { get_event_by_id } from './../../../../../../helpers/get_event_by_id.js';

const DownloadNamesTXTComponent = ( props ) => {

    let {
        issetChackedValues,
        filePrefixList,
        airFiles,
        airFiles_,
        filteredList,

        periodFrom,
        periodTo,
    } = props;


    const click = () => {

        console.dir( props );

        let evnet_name = 'Неопознанные';
        if( filteredList[ 0 ] ){
            if( filteredList[ 0 ].event_id ){
                let event = get_event_by_id( filteredList[ 0 ].event_id );
                if( event !== null ){
                    evnet_name = event.name;
                };
            };
        };
        let petiod = '';
        let arr_from = periodFrom.split( '-' );
        let arr_to = periodTo.split( '-' );
        petiod = `${arr_from[2]}${arr_from[1]}-${arr_to[2]}${arr_to[1]}`;

        let file_name = `${evnet_name} ${petiod}.txt`

        let text = '';
        for( let i = 0; i < filteredList.length; i++ ){
            let { isSelected, name } = filteredList[ i ];
            if( isSelected ){
                text = `${ text }\n${name}`;
            };
        };

        const blob = new Blob([text.trim()], {});
        const downloadLink = document.createElement('a');
        downloadLink.href = URL.createObjectURL(blob);
        // downloadLink.download = `список имён.txt`;
        downloadLink.download = file_name;

        downloadLink.click();



    }

    return (
        <div className = 'downloadNamesTXT'>

            { issetChackedValues? (<>

                <FilterButtonContainer
                    isActive =      { true }
                    title =         { 'Скачать .txt' }
                    clickHandler =  { click }
                />
            </>): '' }
    </div>)

};


export function DownloadNamesTXT( props ){

    const airFiles_ = useSelector( airFilesSlice );
    const dispatch = useDispatch();

    return (
        <DownloadNamesTXTComponent
            { ...props }

            issetChackedValues = { airFiles_.issetChackedValues }
            filePrefixList = { airFiles_.filePrefixList }
            airFiles = { airFiles_.airFiles }
            airFiles_ = { airFiles_ }

            filteredList = { airFiles_.filteredList }

            periodFrom = { airFiles_.periodFrom }
            periodTo = { airFiles_.periodTo }



            // aaaa = { ( callback ) => { dispatch( aaa( callback ) ) } }

        />
    );


}
