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
import PortoSeguro3 from "./assets/porto-seguro-3.jpeg"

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
              subtitle: "Sede Oficial. BH é a única cidade além de SP e do Clube que tem estúdio para transmissão de exercício ponto a ponto.",
              acts: ["Palestra de BAS telepresencial - 07/12", "Confraternização de Natal - 12/12"],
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
              acts: ["Confraternização de Natal - 12/12", "Curso BAS presencial - 25/01"],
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
              subtitle: "Localizada a 124 km de BH, 50 km de Pará de Minas. Os alunos frequentam a sede de Pará.",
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
              subtitle: "Ponto de Encontro, localizado a 600 km de BH.",
              acts: ["Confraternização de Natal, junto com os amigos de Porto Seguro - 12/12"],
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
              subtitle: "Ponto de Encontro inaugurado esse ano, localizado a 644 km de BH.",
              acts: ["Confraternização de Natal - 12/12"],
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
              subtitle: "Ponto de encontro, localizado a 400 km de BH.",
              acts: ["Confraternização de Natal - 12/12"],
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
              title: "Porto Seguro",
              subtitle: "Em fase de conquista. O primeiro curso BAS foi em agosto deste ano com 40 alunos. O segundo foi concluido agora, neste domingo 29/11, com 25 alunos.",
              acts: ["Confecção de Pirâmides - 07/12"],
              image: PortoSeguro3,
              imageWidth: 560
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
