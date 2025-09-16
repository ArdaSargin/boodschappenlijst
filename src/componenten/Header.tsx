interface OpenFormProps {
    openForm: () => void;
};

const Header = ({ openForm }: OpenFormProps) => {
    return ( 
        <header className="grid grid-cols-2 my-0 mx-0 w-full h-20 border-dashed border-b-2 border-b-blue-400 p-4">
            <h1 className="text-4xl font-bold text-blue-400">Boodschappenlijstje</h1>
            <button className="cursor-pointer border-dotted border-2 border-blue-400 text-blue-400 p-1 absolute right-2 top-6 rounded hover:opacity-65" type="button" onClick={openForm}>Product toevoegen</button>
        </header>
     );
}
 
export default Header;