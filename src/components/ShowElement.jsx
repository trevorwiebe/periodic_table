import "./ShownElement.css"

import AtomStructure from "./AtomStructure"

export default function ShowElement({element, onClose}){

    if(Object.keys(element).length === 0) return null;

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <div className="modal-header">
                    <h2>{element.name} {element.symbol ? `(${element.symbol})` : ''}</h2>
                    <button className="close-button" onClick={onClose}>&times;</button>
                </div>

                <div className="modal-body">

                    <div className="first">
                        {element.summary && <p className="summary"><strong>Summary:</strong> {element.summary}</p>}
                        <p><strong>Appearance:</strong> {element.appearance}</p>
                        <p><strong>Atomic Mass:</strong> {element.atomic_mass}</p>
                        <p><strong>Atomic Number:</strong> {element.number}</p>
                        <p><strong>Group / Period:</strong> {element.group} / {element.period}</p>
                        <p><strong>Block:</strong> {element.block}</p>
                        <p><strong>Phase:</strong> {element.phase}</p>

                        <p><strong>Boiling Point:</strong> {element.boil}{element.boil ? ' K' : ''}</p>
                        <p><strong>Melting Point:</strong> {element.melt}{element.melt ? ' K' : ''}</p>
                        <p><strong>Density:</strong> {element.density}</p>
                        <p><strong>Molar Heat:</strong> {element.molar_heat}</p>

                        <p><strong>Category:</strong> {element.category}</p>
                        <p><strong>Discovered By:</strong> {element.discovered_by}</p>
                        <p><strong>Named By:</strong> {element.named_by}</p>

                        <p><strong>Electron Configuration:</strong> {element.electron_configuration_semantic || element.electron_configuration}</p>
                        <p><strong>Shells:</strong> {Array.isArray(element.shells) ? element.shells.join(', ') : element.shells}</p>
                        <p><strong>Electronegativity (Pauling):</strong> {element.electronegativity_pauling}</p>
                        <p><strong>Electron Affinity:</strong> {element.electron_affinity}</p>
                        <p><strong>Ionization Energies:</strong> {Array.isArray(element.ionization_energies) ? element.ionization_energies.join(', ') : element.ionization_energies}</p>
                    </div>
                    <div className="second">
                        <img
                            src={element.image?.url || element.bohr_model_image}
                            alt={element.name}
                            className="element-image"
                        />

                        
                        <AtomStructure url={element.bohr_model_3d}/>

                        {element.source && <p><a href={element.source} target="_blank" rel="noreferrer">Read more on Wikipedia</a></p>}
                        {element.spectral_img && <p><a href={element.spectral_img} target="_blank" rel="noreferrer">Spectral image</a></p>}
                    </div>
                </div>
            </div>
        </div>
    );
}