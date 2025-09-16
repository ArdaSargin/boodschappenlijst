import type { Producten } from "./ts/producten";
import { Fragment } from "react/jsx-runtime";
import Header from "./componenten/Header";
import { useState } from "react";
import Form from "./componenten/Form";
import ProductenLijst from "./componenten/ProductenLijst";
import { v4 as id } from 'uuid';

function App() {
  const [openForm, setOpenForm] = useState(false);
  const [producten, setProducten] = useState<Producten[]>([]);

  function productToevoegen(product: string, hoeveelheid: number) {
    setProducten([...producten, { id: id(), product, hoeveelheid }]);
    setOpenForm(false);
  }

  return (
    <Fragment>
      <Header openForm={() => setOpenForm(true)} />
      <main>
        {openForm && <Form onSluit={() => setOpenForm(false)} onToevoegen={productToevoegen} />}
        {!openForm ? <ProductenLijst producten={producten} /> : null}
      </main>
    </Fragment>
  );
}

export default App
