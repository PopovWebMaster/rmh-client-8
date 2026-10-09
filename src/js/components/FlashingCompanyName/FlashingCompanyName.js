
import React, { useEffect, useState } from "react";
import { useSelector } from 'react-redux';
// import { useDispatch } from 'react-redux';

import { selectorData as companySlice } from './../../redux/companySlice.js';
import { selectorData as userInfoSlice } from './../../redux/userInfoSlice.js';




import './FlashingCompanyName.scss';

const FlashingCompanyNameComponent = ( props ) => {

    let {
        isOpen = false,
        style = {},
        currentCompanyName,

        user_company

    } = props;

    let [ classNameValue, setClassNameValue ] = useState( 'flashingCompanyName' );

    useEffect( () => {


        if( isOpen ){
            if( user_company.length > 1 ){
                setClassNameValue( 'flashingCompanyName FCN_anim_go' );
            };
        }else{
            setClassNameValue( 'flashingCompanyName' );
        };

    }, [ isOpen ] );
    
    return (
        <div 
            className = { classNameValue }
            style = { style }
        >
            <span>{ currentCompanyName }</span>
        </div>
    )

};

export function FlashingCompanyName( props ){

    const company = useSelector( companySlice );
    const userInfo = useSelector( userInfoSlice );


    // const dispatch = useDispatch();

    return (
        <FlashingCompanyNameComponent
            { ...props }
            currentCompanyName = { company.currentCompanyName }
            user_company = { userInfo.user_company }


            // aaaa = { ( callback ) => { dispatch( aaa( callback ) ) } }

        />
    );


}
