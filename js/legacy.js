/* Transition : jeux pas encore convertis au format « contenus markdown ». À supprimer quand tous le seront. */
[['erreur','alert','classique',1,"Erreur d'abord",()=>renderErreur()],['cles','scale','classique',2,"Clés de répartition",()=>renderCles()],['frise','cal','classique',3,"Fin d'exercice",()=>renderFrise()],
 ['banque','bank','mobile',11,"L'appli bancaire",()=>renderBanque()],['messages','chat','mobile',12,"Messages client",()=>renderMessages()],
 ['live','mic','fun',20,"Messages client · en live",()=>renderLive()],['trio','grid','fun',21,"Trio compta",()=>renderTrio()],['webtoon','book','fun',22,"Webtoon",()=>renderWebtoon()],['photofilm','camera','fun',23,"Photo ou film ?",()=>renderPF()],
 ['balance','scale','canevas',30,"La balance du bilan",()=>renderBalance()],['plomberie','drop','canevas',31,"La plomberie de la trésorerie",()=>renderPlomberie()],['tours','cube','canevas',32,"Les tours du bilan",()=>renderTours()]]
.forEach(([id,icon,section,ordre,titre,fn])=>{ if(!AL.games[id]) AL.game(id,{icon,section,ordre,titre,carte:'',duree:'',sansContenu:true,render:fn}); });
