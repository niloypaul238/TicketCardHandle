import { use, useState } from 'react'
import './App.css'
import Buttons from './component/Buttons'
import HeaderCard from './component/HeaderCard'
import Navbar from './component/Navbar'
import Card from './Card'
import Footer from './component/Footer'

function App({fetchApi}) {
  let dataLoad = use(fetchApi)
  
  let [intialData , setIntialData] = useState(dataLoad)
      let [active, setActive] = useState("All")

     let pandingData = intialData.filter(pandings => pandings.status ==="Pending")
    let submitted = intialData.filter(submit => submit.status ==="Submitted")
    let reviwed = intialData.filter(reviwed => reviwed.status ==="Reviewed")

    let [pend , setPend] = useState([...pandingData])
    let [sub , setSub] = useState([...submitted])
    let [revi , setRevi] = useState([...reviwed])

    let filterable = intialData.filter(singleData => singleData.status === active)

 console.log(filterable);
  let cardHandle =(singleCard)=>{
    singleCard.status === "Pending" ? singleCard.status = "Submitted" : singleCard.status = "Reviewed" 
    singleCard.status === "Pending" ? setPend([...pend,singleCard]) : singleCard.status === "Submitted" ? setSub([...sub,singleCard]) : setRevi([...revi,singleCard])
     
     let fpandingData = intialData.filter(pandings => pandings.status === `${active}`)
    // let fsubmitted = intialData.filter(submit => submit.status ==="Submitted")
    // let freviwed = intialData.filter(reviwed => reviwed.status ==="Reviewed")
    console.log(fpandingData);
    }  
  return (
    <>
      <Navbar></Navbar>
      <HeaderCard dataLoad={dataLoad} pandingData={pandingData} submitted={submitted} reviwed={reviwed}></HeaderCard>
      <Buttons active={active} setActive={setActive} pend={pend} sub={sub} revi={revi}></Buttons>
      <div className='grid sm:grid-cols-3 w-11/12 mx-auto gap-4 my-5'>
        {
          active == "All" ?
          intialData.map(singleCard => <Card key={singleCard.ticketId} cardHandle={cardHandle} singleCard={singleCard}></Card>) : filterable.map(singleCard => <Card key={singleCard.ticketId} cardHandle={cardHandle} singleCard={singleCard}></Card>)
        }
      </div>
      <Footer></Footer>
    </>
  )
}

export default App
