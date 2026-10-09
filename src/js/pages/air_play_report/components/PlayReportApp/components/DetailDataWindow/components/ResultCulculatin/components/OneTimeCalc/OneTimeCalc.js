
import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from 'react-redux';

import { selectorData as playReportSlice } from './../../../../../../../../../../redux/playReportSlice.js';

import './OneTimeCalc.scss';

import { AWInputDuration }  from './../../../../../../../../../../components/AlertWindowContainer/AWInputDuration/AWInputDuration.js';
import { convert_sec_to_time } from './../../../../../../../../../../helpers/convert_sec_to_time.js';


const OneTimeCalcComponent = ( props ) => {

    let {
        duration, // sec

        resultPointsSec,

    } = props;

    let [ time, setTime ] = useState( 0 );
    let [ result, setResult ] = useState( '' );

    useEffect( () => {

        console.dir( {
            duration,
            resultPointsSec,
            time,
        } );

        let arr = [];

        for( let i = 0; i < resultPointsSec.length; i++ ){
            if( resultPointsSec[ i ] <= duration ){
                arr.push( convert_sec_to_time( time + resultPointsSec[ i ] ) );
            }else{
                arr.push( '???' );
            };
        };

        let res = '';
        for( let i = 0; i < arr.length; i++ ){
            let item = arr[ i ];
            if( arr[ i + 1 ] ){
               item = `${item}, `
            };
            res = `${res}${item}`
        };

        setResult( res );

    }, [
        duration,
        resultPointsSec,
        time,
    ] );


    const change = ( e ) => {
        let val = e.target.value;
        let num = Number( val );
        if( num >=0 && num <=86400 ){
            setTime( Number( val ) );
        };
    }


    return (

        <div className = 'DDW_OneTimeCalc'>
            <input 
                type = 'number'
                value = { time }
                onChange = { change }
                className = 'DDW_OneTimeCalc_secInp'
            />

            <AWInputDuration
                value = { time }
                title = ''
                changeHandler = { setTime }
            />

            <input   
                className = 'DDW_OneTimeCalc_res'
                type = 'text'
                value = { result }
                onChange = { () => {} }
            />

            
        </div>
        
    )

};


export function OneTimeCalc( props ){

    const playReport = useSelector( playReportSlice );
    const dispatch = useDispatch();

    return (
        <OneTimeCalcComponent
            { ...props }
   

            // filteredList = { playReport.filteredList }
            resultPointsSec = { playReport.resultPointsSec }


            // setAditionalSpecialWindowIsOpen = { ( val ) => { dispatch( setAditionalSpecialWindowIsOpen( val ) ) } }
            // setResultPointsSec = { ( val ) => { dispatch( setResultPointsSec( val ) ) } }


        />
    );


}
