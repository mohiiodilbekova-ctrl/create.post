import React from"react"// React kutubxonasi
import ReactDOM from"react-dom/client"// DOM bilan ishlash

import App from"./App"// asosiy komponent

import {Provider }from"react-redux"// Redux ulash uchun
import {store }from"./redux/store"// store import qilindi

ReactDOM.createRoot(document.getElementById("root")).render(
<Provider store={store}> {/* Reduxni butun appga ulayapmiz */}
<App/> {/* asosiy komponent */}
</Provider>
)