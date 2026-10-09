
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';

import { selectorData as playReportSlice, setResultPointsSec } from './../../../../../../../../redux/playReportSlice.js';

import './ResultCulculatin.scss';


import { convert_ms_to_time } from './../../../../../../../../helpers/convert_ms_to_time.js';
import { Points } from './components/Points/Points.js';
import { AWInputDuration }  from './../../../../../../../../components/AlertWindowContainer/AWInputDuration/AWInputDuration.js';
import { OneTimeCalc } from './components/OneTimeCalc/OneTimeCalc.js';

const ResultCulculatinComponent = ( props ) => {

    let {
        filteredList,
        resultPointsSec,
        detailDataIsActive,

    } = props;
    let [ time_0, setTime_0 ] = useState( 0 );
    let [ time_1, setTime_1 ] = useState( 0 );
    let [ time_2, setTime_2 ] = useState( 0 );
    let [ time_3, setTime_3 ] = useState( 0 );
    let [ time_4, setTime_4 ] = useState( 0 );
    let [ time_5, setTime_5 ] = useState( 0 );
    let [ time_6, setTime_6 ] = useState( 0 );
    let [ time_7, setTime_7 ] = useState( 0 );

    let [ duration, setDuration ] = useState( 0 );







    useEffect( () => {


    }, [] );

     


    return (

        <div className = 'DDW_ResultCulculatin'>
            <Points />
            
            <div className = 'DDW_RC_duration'>
                <AWInputDuration
                    value = { duration }
                    title = 'Хронометраж'
                    changeHandler = { setDuration }
                />
                <span>сек - { duration }</span>
            </div>

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />

            <OneTimeCalc
                duration = { duration }
            />
            
            <OneTimeCalc
                duration = { duration }
            />
            
        </div>
        
    )

};


export function ResultCulculatin( props ){

    const playReport = useSelector( playReportSlice );
    const dispatch = useDispatch();

    return (
        <ResultCulculatinComponent
            { ...props }
   

            filteredList = { playReport.filteredList }
            resultPointsSec = { playReport.resultPointsSec }
            detailDataIsActive = { playReport.detailDataIsActive }


            // setAditionalSpecialWindowIsOpen = { ( val ) => { dispatch( setAditionalSpecialWindowIsOpen( val ) ) } }
            setResultPointsSec = { ( val ) => { dispatch( setResultPointsSec( val ) ) } }


        />
    );


}
