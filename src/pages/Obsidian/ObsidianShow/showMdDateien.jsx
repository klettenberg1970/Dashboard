

export default function ShowMdDateien({ mdDateien, onMdAuswahl }) {
  //                                  ⬆️ Props empfangen

  return (
    < >
      {mdDateien?.dateien?.map(({ id, name }) => (
        <div  key={id}>
          {/* 📌 onMdAuswahl wird aufgerufen */}
          <button onClick={() => onMdAuswahl(id)}>
            {name}
          </button>
        </div>
      ))}
    </>
  );
}