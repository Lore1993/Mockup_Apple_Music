import NavBarSelect from './components/NavBarSelect'
import { Row, Col } from 'react-bootstrap';
import NovitaSection from './components/Novita_section';
import NuoviEpisodi from './components/Nuovi_Episodi_section';
import NuoveUsciteSection from './components/NewRelease';
import AltroDaEsplorare from './components/Other';
import FooterSec from './components/FooterSection';
import { Provider } from 'react-redux';
import { store } from './redux/store/store';

function App() {
  return (
    <Provider store={store}>
    <>
    <div className='bg-dark'>
      <div className="me-5"> 
      <NavBarSelect className='bg-dark'>
        {/* Novita' statico */}
        <Row className="mb-3">
          <NovitaSection/>
        </Row>

        {/* Nuovi episodi radio, statico */}
        <Row className="mb-3">
          <NuoviEpisodi/>
        </Row>

        {/* Nuove Uscite dinamico */}
        <Row className="mb-3">
          <NuoveUsciteSection/>
        </Row>

        {/* Altro da esplorare statico */}
        <Row className="mb-3">
          <AltroDaEsplorare/>
        </Row>
         <footer><FooterSec/></footer>
      </NavBarSelect>
      </div>
      </div>
     
    </>
    </Provider>
  )
}

export default App
