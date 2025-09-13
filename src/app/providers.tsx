"use client"

import { store } from "@/redux"
import React from "react"
import { Provider } from "react-redux"

interface IProviderPropsType {
    children: React.ReactNode
}

export function Providers({children}: IProviderPropsType) {
    return <Provider store={store}>{children}</Provider>
}