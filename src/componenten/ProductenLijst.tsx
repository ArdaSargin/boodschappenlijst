import type { Producten } from "../ts/producten";

interface ProductenProps {
    producten: Producten[];
};

const ProductenLijst = ({ producten }: ProductenProps) => {
    return <ul className="mx-[30rem] my-10 flex flex-col">
        {
            producten.map((product) => {
                return <li className="border-dashed border-blue-400 border-2 grid grid-cols-3 text-xl pl-2 text-blue-400 w-80 h-8.5 rounded-xs text-nowrap mb-8" key={product.id}>
                    <p>{product.hoeveelheid}.</p>
                    <p>{product.product}</p>                  
                </li>;
            })
        }
    </ul>;
}
 
export default ProductenLijst;