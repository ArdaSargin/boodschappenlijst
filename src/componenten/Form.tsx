import { useState } from "react";
import { RxCross2 } from "react-icons/rx";

interface SluitProps {
    onSluit: () => void;
    onToevoegen: (product: string, hoeveelheid: number) => void;
};

const Form = ({ onSluit, onToevoegen }: SluitProps) => {
    const [product, setProduct] = useState('');
    const [hoeveelheid, setHoeveelheid] = useState('');

    // Creëer een product

    const nieuwProduct = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const hoeveelheidUnknown = hoeveelheid as unknown;
        const intHoeveelheid = (hoeveelheidUnknown as number);

        onToevoegen(product, intHoeveelheid);
    }

    return ( 
        <form onSubmit={nieuwProduct} className="flex flex-col border-solid border-4 border-blue-400 w-96 h-72 mt-28 ml-96 rounded">
            <div className="mt-3 ml-5 flex flex-row w-full">
                <h2 className="text-3xl text-blue-400 font-bold">Product toevoegen</h2>
                <RxCross2 className="mt-2 ml-13 cursor-pointer" size={25} onClick={onSluit} />
            </div>

            <label className="mt-2 ml-6 text-xl font-medium text-blue-400" htmlFor="Product">Product</label>
            <input className="mt-3 ml-6 w-72 h-7 border-dashed border-2 border-blue-400 text-blue-400 " type="text" value={product} onChange={(e) => setProduct(e.target.value)} />

            <label className="mt-4 ml-6 text-xl font-medium text-blue-400" htmlFor="Hoeveelheid">Hoeveelheid</label>
            <input className="mt-3 ml-6 w-72 h-7 border-dashed border-2 border-blue-400 text-blue-400" type="number" value={hoeveelheid} onChange={(e) => setHoeveelheid(e.target.value)} />
            <button className="mt-5 ml-6 text-center w-72 h-9 border-dashed border-2 border-blue-400 cursor-pointer text-blue-400 hover:opacity-65" type="submit">Toevoegen</button>
        </form>
     );
}
 
export default Form;