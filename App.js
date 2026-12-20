import React, { useMemo, useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity, TextInput, StyleSheet, StatusBar } from 'react-native';

const GREEN = '#24543A';
const LIGHT = '#F2F6EF';
const plants = [
  {name:'Pomodoro', type:'Ortaggio', season:'Semina protetta: fine inverno · Trapianto: primavera', water:'Regolare, senza bagnare le foglie', sun:'Pieno sole'},
  {name:'Zucchina', type:'Ortaggio', season:'Semina: primavera · Raccolta: estate', water:'Regolare e abbondante', sun:'Pieno sole'},
  {name:'Lattuga', type:'Ortaggio', season:'Semina scalare in primavera e autunno', water:'Frequente, terreno fresco', sun:'Sole o mezz’ombra'},
  {name:'Basilico', type:'Aromatica', season:'Semina: primavera · Raccolta: estate', water:'Quando il terreno inizia ad asciugare', sun:'Sole, al riparo dal freddo'},
  {name:'Carota', type:'Ortaggio', season:'Semina diretta: primavera e fine estate', water:'Costante durante la germinazione', sun:'Sole'},
  {name:'Rosmarino', type:'Aromatica', season:'Impianto preferibilmente in primavera', water:'Moderata; teme ristagni', sun:'Pieno sole'}
];

const tabs = [
  ['home','⌂','Home'], ['plants','♧','Piante'], ['calendar','▦','Calendario'],
  ['garden','▤','Il mio orto'], ['more','⋯','Altro']
];

function Pill({children}) { return <View style={s.pill}><Text style={s.pillText}>{children}</Text></View>; }
function Card({children, style}) { return <View style={[s.card, style]}>{children}</View>; }
function SectionTitle({children, action}) {
  return <View style={s.sectionHead}><Text style={s.sectionTitle}>{children}</Text>{action ? <Text style={s.action}>{action}</Text> : null}</View>;
}

export default function App() {
  const [tab, setTab] = useState('home');
  const [query, setQuery] = useState('');
  const [entries, setEntries] = useState([{id:1,title:'Preparare il terreno',detail:'Attività suggerita · Da pianificare'}]);
  const filtered = useMemo(() => plants.filter(p => p.name.toLowerCase().includes(query.toLowerCase())), [query]);

  const addEntry = () => setEntries(old => [{id:Date.now(),title:'Controllo delle colture',detail:'Registrato oggi'}, ...old]);

  const header = <View style={s.header}>
    <View><Text style={s.brand}>🌱 ORTO PERFETTO</Text><Text style={s.subbrand}>Il tuo orto, in equilibrio</Text></View>
    <View style={s.avatar}><Text style={{fontSize:18}}>🌿</Text></View>
  </View>;

  const home = <>
    <View style={s.hero}>
      <Text style={s.eyebrow}>IL TUO SPAZIO VERDE</Text>
      <Text style={s.heroTitle}>Coltiva bene.{'\n'}Ogni giorno.</Text>
      <Text style={s.heroText}>Tieni sotto controllo piante, attività e condizioni del tuo orto.</Text>
      <View style={s.heroBottom}><Pill>Profilo orto da configurare</Pill><Text style={s.heroIcon}>🌱</Text></View>
    </View>
    <SectionTitle action="Dettagli ›">Panoramica</SectionTitle>
    <View style={s.grid}>
      <Card style={s.stat}><Text style={s.statIcon}>🌤️</Text><Text style={s.statLabel}>METEO</Text><Text style={s.statValue}>Da collegare</Text><Text style={s.muted}>Posizione non impostata</Text></Card>
      <Card style={s.stat}><Text style={s.statIcon}>🪴</Text><Text style={s.statLabel}>LE MIE PIANTE</Text><Text style={s.statValue}>0 piante</Text><Text style={s.muted}>Aggiungi le colture</Text></Card>
    </View>
    <SectionTitle action="Apri calendario ›">Da fare nell'orto</SectionTitle>
    <Card><View style={s.taskRow}><Text style={s.taskIcon}>📝</Text><View style={{flex:1}}><Text style={s.itemTitle}>Configura il tuo orto</Text><Text style={s.muted}>Imposta posizione, dimensioni e colture.</Text></View><Text style={s.chevron}>›</Text></View></Card>
    <SectionTitle action="Vedi tutto ›">Consiglio del giorno</SectionTitle>
    <Card style={s.tip}><Text style={s.tipTitle}>🌿 Osserva prima di intervenire</Text><Text style={s.body}>Controlla regolarmente le foglie, il terreno e la presenza di insetti. Un diario costante aiuta a individuare per tempo eventuali cambiamenti.</Text></Card>
  </>;

  const plantPage = <>
    <Text style={s.pageTitle}>Enciclopedia</Text><Text style={s.pageIntro}>Una guida alle piante dell’orto e alle aromatiche.</Text>
    <TextInput value={query} onChangeText={setQuery} placeholder="Cerca una pianta..." placeholderTextColor="#829187" style={s.search}/>
    {filtered.map(p => <Card key={p.name}><Text style={s.itemTitle}>🌱 {p.name}</Text><Text style={s.muted}>{p.type} · {p.sun}</Text><Text style={s.body}>{p.season}</Text><Text style={s.body}>Irrigazione: {p.water}.</Text></Card>)}
    <Text style={s.note}>Schede dimostrative iniziali: periodi e pratiche vanno adattati alla varietà, al microclima e alle condizioni locali.</Text>
  </>;

  const calendarPage = <>
    <Text style={s.pageTitle}>Calendario dell’orto</Text><Text style={s.pageIntro}>Pianifica semine, trapianti, raccolte e manutenzione.</Text>
    <Card><Text style={s.statLabel}>DICEMBRE · ESEMPIO DI PIANIFICAZIONE</Text><Text style={s.itemTitle}>🌱 Programma le prossime colture</Text><Text style={s.body}>Controlla le previsioni locali, organizza le rotazioni e prepara il terreno solo quando è in condizioni adatte.</Text><Pill>Calendario locale da configurare</Pill></Card>
    <Card><Text style={s.itemTitle}>🌙 Fasi lunari</Text><Text style={s.body}>Le fasi lunari saranno mostrate con date astronomiche. Le pratiche tradizionali saranno separate dalle evidenze scientifiche.</Text></Card>
  </>;

  const gardenPage = <>
    <Text style={s.pageTitle}>Il mio orto</Text><Text style={s.pageIntro}>Un diario personale di semine, cure e raccolti.</Text>
    <TouchableOpacity onPress={addEntry} style={s.primaryButton}><Text style={s.primaryText}>＋ Registra un’attività</Text></TouchableOpacity>
    {entries.map(e => <Card key={e.id}><Text style={s.itemTitle}>📒 {e.title}</Text><Text style={s.muted}>{e.detail}</Text></Card>)}
    <Card><Text style={s.itemTitle}>📷 Diario fotografico</Text><Text style={s.body}>La raccolta e il confronto delle fotografie saranno aggiunti nella fase dedicata a profili e archivio.</Text></Card>
  </>;

  const morePage = <>
    <Text style={s.pageTitle}>Esplora ORTO PERFETTO</Text><Text style={s.pageIntro}>Gli strumenti che comporranno l’app completa.</Text>
    {['🔬 Malattie e parassiti','🌦️ Meteo agricolo','🤝 Consociazioni e rotazioni','🧪 Concimi e terreno','🤖 Assistente AI','🧺 Raccolta e conservazione','⚙️ Posizione e impostazioni'].map(x => <Card key={x}><Text style={s.itemTitle}>{x}</Text><Text style={s.muted}>Sezione prevista nello sviluppo completo</Text></Card>)}
  </>;

  const content = tab==='home' ? home : tab==='plants' ? plantPage : tab==='calendar' ? calendarPage : tab==='garden' ? gardenPage : morePage;

  return <SafeAreaView style={s.safe}>
    <StatusBar barStyle="dark-content" backgroundColor={LIGHT}/>
    {header}
    <ScrollView contentContainerStyle={s.content} showsVerticalScrollIndicator={false}>{content}</ScrollView>
    <View style={s.nav}>{tabs.map(([id,icon,label]) => <TouchableOpacity key={id} onPress={()=>{setTab(id);setQuery('')}} style={s.navItem}><Text style={[s.navIcon,tab===id&&s.navActive]}>{icon}</Text><Text style={[s.navLabel,tab===id&&s.navActive]}>{label}</Text></TouchableOpacity>)}</View>
  </SafeAreaView>;
}

const s = StyleSheet.create({
  safe:{flex:1,backgroundColor:LIGHT}, header:{paddingHorizontal:20,paddingTop:10,paddingBottom:14,flexDirection:'row',justifyContent:'space-between',alignItems:'center'},
  brand:{fontSize:18,fontWeight:'900',letterSpacing:1.2,color:GREEN},subbrand:{fontSize:12,color:'#718176',marginTop:3},avatar:{width:40,height:40,borderRadius:14,backgroundColor:'#E2EBDD',alignItems:'center',justifyContent:'center'},
  content:{paddingHorizontal:18,paddingBottom:24},hero:{backgroundColor:GREEN,borderRadius:24,padding:22,marginBottom:22,overflow:'hidden'},
  eyebrow:{color:'#C9DDC9',fontSize:10,fontWeight:'800',letterSpacing:1.5},heroTitle:{fontSize:32,lineHeight:37,fontWeight:'800',color:'white',marginTop:10},heroText:{fontSize:13,lineHeight:20,color:'#E2EEE4',marginTop:9,maxWidth:260},
  heroBottom:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',marginTop:20},pill:{alignSelf:'flex-start',backgroundColor:'#E8F0E7',paddingHorizontal:10,paddingVertical:7,borderRadius:20},pillText:{fontSize:10,fontWeight:'700',color:GREEN},heroIcon:{fontSize:34},
  sectionHead:{flexDirection:'row',justifyContent:'space-between',alignItems:'center',marginTop:5,marginBottom:10},sectionTitle:{fontSize:17,fontWeight:'800',color:'#263D2E'},action:{fontSize:11,color:'#557A5F',fontWeight:'700'},
  grid:{flexDirection:'row',gap:10,marginBottom:16},card:{backgroundColor:'white',borderRadius:18,padding:16,marginBottom:10,borderWidth:1,borderColor:'#E8EEE5'},
  stat:{flex:1,minHeight:125},statIcon:{fontSize:21},statLabel:{fontSize:9,fontWeight:'800',letterSpacing:1,color:'#7A8B7D',marginTop:7},statValue:{fontSize:16,fontWeight:'800',color:GREEN,marginTop:5},muted:{fontSize:11,color:'#829087',marginTop:4,lineHeight:16},
  taskRow:{flexDirection:'row',alignItems:'center',gap:12},taskIcon:{fontSize:24},itemTitle:{fontSize:15,fontWeight:'800',color:'#294532'},chevron:{fontSize:24,color:'#79917D'},tip:{backgroundColor:'#EAF2E7'},tipTitle:{fontSize:14,fontWeight:'800',color:GREEN},body:{fontSize:12,lineHeight:19,color:'#596A5D',marginTop:7},
  pageTitle:{fontSize:25,fontWeight:'900',color:'#263D2E',marginTop:8},pageIntro:{fontSize:13,lineHeight:19,color:'#748277',marginTop:5,marginBottom:15},search:{backgroundColor:'white',borderColor:'#E1E9DE',borderWidth:1,borderRadius:14,paddingHorizontal:15,paddingVertical:12,marginBottom:13,color:'#263D2E'},
  note:{fontSize:11,lineHeight:17,color:'#7A887D',marginTop:5,marginBottom:15},primaryButton:{backgroundColor:GREEN,padding:15,borderRadius:15,alignItems:'center',marginBottom:14},primaryText:{color:'white',fontWeight:'800',fontSize:13},
  nav:{flexDirection:'row',backgroundColor:'white',paddingTop:9,paddingBottom:7,borderTopWidth:1,borderTopColor:'#E5EBE2',justifyContent:'space-around'},navItem:{alignItems:'center',minWidth:55},navIcon:{fontSize:20,color:'#829087'},navLabel:{fontSize:9,color:'#829087',marginTop:3,fontWeight:'600'},navActive:{color:GREEN,fontWeight:'900'}
});
