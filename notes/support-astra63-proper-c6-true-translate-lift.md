# A proper six-root incidence cycle with a true translated pair-score lift

**Proved as an original-ledger supply; not a bound on the lift.** Large scalar sixth energy supplies genuine six-root equalities with many common integer translations into three actual binary sums and three selected actual triple sums. Both triangles of shift differences are composed of genuine score chords. Real residue marks can be inserted directly on the six exterior roots without assuming that their raw differences have assigned prime factors.

## 1. Stock, a real incidence graph, and almost-linear path collisions

Work on a monotone dyadic shell for the fixed integral cubic \(f\). Let \(S=f(A)\) consist of \(n\) true scores, \(Z=2S\), and let \(L=n^{o(1)}\) change between lines. For every nonzero integer \(u\) there are at most \(L\) ordered \((s,s')\in S^2\) with \(s-s'=u\); for every \(u\) there are at most \(L\) binary representations \(u=s+s'\). The former follows by choosing the nonzero divisor \(x-x'\) of \(f(x)-f(x')\) and using the remaining quadratic. For the latter, rationally translate and rescale the roots to depress the cubic. The binary sum then factors as the raw pair sum times a quadratic, and the raw pair sum is nonzero on the shell. For each possible raw pair sum divisor, solving the quadratic in one root finishes the bound. All integer heights here are polynomial in \(n\). Equal labels refer to the actual root identities, equivalently to equal scores on this shell.

Put \(r_3(t)=r_{S+S+S}(t)\), \(T_6=\sum_t r_3(t)^2\) and \(\lambda=T_6/n^3\). Assume \(\lambda^2/n\ge n^\delta\) with fixed \(\delta>0\), allowing subpower changes in this inequality. In the bottom scalar regime \(T_6^2\ge n^2T_8/L,\ T_8\ge n^{5+\delta}\), this follows with a subpower loss. Fix a dyad \(P=\{t:d\le r_3(t)<2d\}\) with \(\sum_{t\in P}r_3(t)^2\ge T_6/L\). Then
\[
  \lambda/L\le d\le Ln,\qquad |P|\le Ln^3\lambda/d^2.
\]
The lower bound on \(d\) uses \(\sum_t r_3(t)=n^3\); the upper follows by fixing a first root.

Put an edge between \(t\in P\) and \(z\in Z\) exactly when \(t-z\in S\), with this genuine score as the edge label. Every left degree is between \(d/L\) and \(2d\), since each pair score has at most \(L\) representations. There are at least \(n^3\lambda/(Ld)\) edges. Any two distinct vertices on either side have at most \(L\) common neighbours: a common neighbour reads their nonzero difference as an actual score chord, and each such chord has bounded multiplicity.

We may pass to a genuine subgraph with \(E\ge n^3\lambda/(Ld)\) edges, left degrees \(\asymp_L d\), and right degrees \(\asymp_L s\) for some \(s\ge n\lambda/(Ld)\). To see this, take a dyadic right-degree class carrying at least a logarithmic fraction of the edges. Write \(E'\) for its edge count, and \(P',Z'\) for the two vertex sets at this point. Repeatedly remove any left vertex below \(E'/(4|P'|)\) or right vertex below \(E'/(4|Z'|)\), keeping the denominators fixed at the initial set sizes. All deletions together remove at most \(E'/2\). This supplies the claimed lower degrees, and the original left bound and chosen right dyad supply the upper degrees. All subsequent edges belong to this actual subgraph.

## 2. Genuine residue marks via length-three paths

Give each edge label its actual root residue modulo \(p\) at the \(Z\)-end and modulo \(q\) at the \(P\)-end. The basic conclusion needs neither prime nor coprime moduli. Assume
\[
             (pq)^2\ \le\ \frac{d\lambda}{n^{1+\eta}}                 \tag{1}
\]
for some fixed \(\eta>0\). In particular \(p=q=1\) is allowed.

At each \(Z\)-vertex the total number of edges in \(p\)-colour classes below its degree divided by \(pL'\) is at most its degree divided by \(L'\), where \(L'\) can be any sufficiently large subpower loss. Similarly discard small \(q\)-classes at the \(P\)-ends. Thus at least a fixed fraction of edges are large in both their own colour classes.

For any such middle edge \(t_1-z_1\), with root score label \(b\), choose the path
\[
          t_0-z_1-t_1-z_0,\quad
          a=t_0-z_1,\quad b=t_1-z_1,\quad c=t_1-z_0
\]
by taking \(a\) in the same actual \(p\)-colour as \(b\) at \(z_1\), and \(c\) in the same actual \(q\)-colour as \(b\) at \(t_1\). Exclude \(t_0=t_1\) and \(z_0=z_1\). Also exclude \(a=c\): for a fixed \(a\) and fixed middle edge there is at most one choice of \(z_0\) giving this equality, and conversely. The two available colour classes have sizes at least \(s/(Lp)\) and \(d/(Lq)\), both growing by a fixed power under (1) and the degree bounds, so these exclusions are negligible. The number \(M_{p,q}\) of these actual paths, each with distinct vertices on its own two sides and three different root labels, satisfies
\[
           M_{p,q}\ \ge\ \frac{Eds}{Lpq}
                  \ \ge\ \frac{n^4\lambda^2}{Ld p q}.                \tag{2}
\]

Group the paths by the ordered endpoint pair \((t_0,z_0)\), the raw \(q\)-colour of \(a\), and the raw \(p\)-colour of \(c\). There are at most \(|P|\,|Z|\,pq\) groups. For two paths in one group the two endpoint wedges have their intended matching colours; the four internal wedges were already marked. The average group size is at least \(d\lambda/(Ln p^2q^2)\), which is a fixed power by (1).

For clarity, all improper pairs can be removed *after* this grouping, without subtracting padded diagonal matrix traces. Both paths have the same virtual integer \(k=t_0-z_0=a-b+c\). Given the first path, prescribe any of its three scores in any one of the second path's three positions. The other two scores have fixed sum or difference. A zero difference would identify two consecutive labels in the second path, hence a repeated vertex, already excluded. Thus there are only \(L\) choices of the two remaining scores and, given the endpoints, the second path is then determined. In particular every shared internal vertex, which gives a shared edge label to one endpoint, is also covered. Therefore improper ordered pairs cost at most \(LM_{p,q}\), negligible against the Cauchy lower bound. The genuine labelled cycles number at least
\[
                   \frac{n^3\lambda^3}{L p^3q^3}.                  \tag{3}
\]
All six actual root labels are distinct.

There is a useful identical-colour improvement. For \(p=q=k\) with the same raw residue colouring used at both ends, each internal path has all three labels in the very same colour. The outer grouping has only \(k\) colour choices per endpoint, not \(k^2\). The lower bound in (3) becomes \(n^3\lambda^3/(L k^5)\), provided \(k^3\le d\lambda/n^{1+\eta}\). More generally, the separate \(p,q\) argument uses any two deterministic colourings with at most \(p,q\) colours; only the stated congruence consequences require raw residue colours.

## 3. The mark in genuine original arithmetic coordinates

Write the other path labels as \((a',b',c')\). The equal virtual sums give the **actual proper** scalar sixth conservation
\[
                        a+c+b'=a'+c'+b.
\]
In particular \(T_6\) bounds the number of distinct ordered exterior label sextuples. Fix one such sextuple and write the first internal pair score as the actual integer \(w=z_1\). All remaining geometry is now determined by a single real integer translate:
\[
\begin{array}{lll}
 z_1=w,& z_0=w+b-c,& z_1'=w+a-a',\\
 t_0=w+a,& t_1=w+b,& t_1'=w+a-a'+b'.
\end{array}
\]
The three displayed \(z\)'s must belong to the true \(Z=2S\); the three displayed \(t\)'s must belong to the chosen true high \(r_3\)-dyad \(P\). The three pairwise differences among the \(z\)'s are \(b-c,\ a-a',\ b'-c'\), up to signs. The three among the \(t\)'s are \(b-a,\ b'-a',\ c-c'\), up to signs. Thus each triangle has three genuine *nonzero* chord edges from the same six exterior roots. Under the residue markings its \(t\) triangle is in one score class modulo \(p\) (the comparisons at \(Z\)-vertices), and its \(z\) triangle is in one score class modulo \(q\) (comparisons at \(P\)-vertices). This is not a substitution of congruence membership for a true integer score or translate.

At \(p=q=1\), counting ordered cycles by their exterior sextuple therefore forces at least \(\lambda^2/L\) actual anchor placements on average per allowed sextuple, counting zero for a sextuple that has no lift. In particular some proper sextuple has at least that many placements. If the marked exterior sextuples are counted only by the ambient \(T_6\), the stated average lower loses \(p^3q^3\), or \(k^5\) in the one-colour case. Any sharper averaging with a smaller marked exterior inventory would have to be justified separately.

An upper of \(L n\) on the unmarked six-way actual intersection for each relevant proper exterior sextuple would contradict \(\lambda^2/n\ge n^\delta\), and would exclude this bottom branch without a typical-degree assumption. We do not establish that upper. A one-point bound for representations by three cubes, a generic uniformity statement modulo a prime, or an abstract result on three translates of an arbitrary Sidon sumset is not such a bound. This argument is a proved original-ledger supply, not a nonzero real angular phase transfer and not completion of the unrestricted eighth-moment problem.