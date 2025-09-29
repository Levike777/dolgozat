import HouseCard from "./components/HouseCard"

const Fejlec = () => (
  <header>
    <h1>Eladó Házak</h1>
  </header>
);

const Lablec = () => {
  const today = new Date();
  const formattedDate = today.toLocaleDateString('hu-HU') + ".";
  return (
    <footer style={{ marginTop: "32px" }}>
      <p>
        <small>
          Az oldalt készítette: <b>Oláh Levente Marcell</b>, készítés dátuma: <i>{formattedDate}</i>
        </small>
      </p>
    </footer>
  );
};

function App() {
  return (
    <>
      <Fejlec />
      <main style={{ margin: "24px 0" }}>
        <HouseCard
          title="Családi ház a Rózsadombon"
          location="Budapest II. ker"
          isNew={true}
          price={250000000}
          features={["panoráma", "garázs", "kert"]}
        />
        <HouseCard
          title="Tégla lakás Belvárosban"
          location="Szeged belváros"
          isNew={false}
          price={49500000}
          features={["erkély", "lift", "tégla"]}
        />
        <HouseCard
          title="Nyaraló a Balatonnál"
          location="Balatonfüred"
          isNew={false}
          price={72000000}
          features={["medence", "terasz", "panoráma"]}
        />
        <HouseCard
          title="Új építésű ikerház"
          location="Debrecen"
          isNew={true}
          price={98000000}
          features={["dupla garázs", "kert", "napelem"]}
        />
        <HouseCard
          title="Felújított polgári lakás"
          location="Pécs belváros"
          isNew={false}
          price={62000000}
          features={["galéria", "erkély", "nagy belmagasság"]}
        />
        <HouseCard
          title="Kertes ház a hegyekben"
          location="Visegrád"
          isNew={false}
          price={87000000}
          features={["kandalló", "panoráma", "pince"]}
        />
        <HouseCard
          title="Modern okosotthon"
          location="Győr-Ménfőcsanak"
          isNew={true}
          price={125000000}
          features={["okosvezérlés", "garázs", "kert"]}
        />
      </main>
      <Lablec />
    </>
  )
}

export default App