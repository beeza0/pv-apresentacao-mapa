import React from 'react';
import './App.css';
import LocationIcon from "./components/LocationIcon";
import ModalInfo from "./components/ModalInfo";
import BeloHorizonte from "./assets/belo-horizonte.jpeg"
import ParaDeMinas from "./assets/para-de-minas.jpeg"
import Pitangui from "./assets/pitangui.jpeg"
import Nanuque from "./assets/nanuque.jpeg"
import Vitoria from "./assets/vitoria.jpeg"
import MontesClaros from "./assets/montes-claros.jpeg"
import PortoSeguro from "./assets/porto-seguro.jpeg"
import PortoSeguro2 from "./assets/ps.jpeg"

function App() {

const [ openModal, setOpenModal ] = React.useState(false)
const [ modalState, setModalState ] = React.useState({})

const handleClose = () => setOpenModal(false)

  return (
    <div className="App">
      <ModalInfo modalState={modalState} handleClose={handleClose} open={openModal}
      />
      <div className="container">
        <div 
          className="city-icon" 
          data-city="Belo Horizonte" 
          style={{ top: "74.4vh", left: "34.7vw" }}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Belo Horizonte",
              subtitle: "Sede Oficial. BH é a única cidade depois de SP e o CLube que tem estúdio para transmissão de exercício ponto a ponto",
              acts: [],
              image: BeloHorizonte,
              imageWidth: 500
            })
          }}  
        >
          <LocationIcon color={"red"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Para de Minas" 
          style={{top: "74vh", left: "30vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Pará de Minas",
              subtitle: "Sede de Alunos, localizada a 70 km de BH.",
              acts: [],
              image: ParaDeMinas,
              imageWidth: 600
            })
          }}  
        >
          <LocationIcon color={"green"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Pitangui" 
          style={{top: "71.5vh", left: "28vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Pitangui",
              subtitle: "Localizada a 600 km de BH, 50 km de Pará de Minas. Os alunos frequentam a sede de Pará.",
              acts: [],
              image: Pitangui,
              imageWidth: 500
            })
          }}  
        >
          <LocationIcon color={"blue"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Nanuque" 
          style={{top: "40.5vh", left: "63.2vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Nanuque",
              subtitle: "Ponto de Encontro, localizada a 600 km de BH.",
              acts: [],
              image: Nanuque,
              imageWidth: 600
            })
          }} 
        >
          <LocationIcon color={"green"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Vitória" 
          style={{top: "81.5vh", left: "62.3vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Vitória",
              subtitle: "Em processo de abertura de Ponto de Encontro, em breve inauguração, localizada a 644 km de BH.",
              acts: [],
              image: Vitoria,
              imageWidth: 600
            })
          }}   
        >
          <LocationIcon color={"blue"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Montes Claros" 
          style={{top: "22.7vh", left: "36.35vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Montes Claros",
              subtitle: "Ponto de encontro, localizada a 400 km de BH.",
              acts: [],
              image: MontesClaros,
              imageWidth: 600
            })
          }} 
        >
          <LocationIcon color={"blue"}/>
        </div>
        <div 
          className="city-icon" 
          data-city="Porto Seguro" 
          style={{top: "18.1vh", left: "72.3vw"}}
          onClick={() => {
            setOpenModal(true)
            setModalState({
              title: "Porto Seguro / Eunápolis ",
              subtitle: "Em fase de conquista. Período de convivência informal.",
              acts: [],
              image: PortoSeguro2,
              imageWidth: 360
            })
          }} 
        >
          <LocationIcon color={"green"}/>
        </div>
      </div>
    </div>
  );
}

export default App;
