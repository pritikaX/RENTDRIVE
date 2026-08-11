import React from 'react'
import Breadcrum from '../Components/Breadcrum'
import Feature from '../Components/Faq'
import Stats from '../Components/Stats'
import Banner from '../Components/Banner'

export default function FaqPage() {
    return (
        <>
            <Breadcrum title="Faq" />
            <Feature />
            <Stats />
            <Banner />
        </>
    )
}