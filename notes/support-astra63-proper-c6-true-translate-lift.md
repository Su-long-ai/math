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

## Addendum: two distinct auxiliary raw marks on a genuine signed winner

This is a separate signed supply on the original eight-root ledger, not a consequence of the six-cycle lift above. It needs no bottom-band assumption and does not identify a third-intersection parameter.

Let \(A\) have \(n\) roots of polynomial height, with \(f\) injective on \(A\). Put \(F(\theta)=\sum_{x\in A}e(\theta f(x))\), \(G=|F|^4=\sum_v C_4(v)e(v\theta)\),
\[
 T=\int G^2,\qquad H(d)=\int G(\theta)G(\theta+d)\,d\theta,\qquad
 \lambda=\sqrt T/n^2 .
\]
Assume \(T\ge n^{5+\delta}\) for a fixed \(\delta>0\), and let \(d\) be any *real* displacement for which \(H(d)\ge T/n^{o(1)}\). Let \(P\asymp\lambda n^{-\eta}\) with \(0<2\eta<\delta\). Take the old-prime dyad \(\ell\asymp Q\), with \(Q\ge4P\) and \(Q\le\lambda^2n^{-\eta}\). We claim that, for almost every prime \(\ell\) in this dyad, there is an auxiliary bank \(\mathcal P\subset[P,2P]\) of prime density \(1-o(1)\) (which can be chosen independently of \(\ell,d\)) such that
\[
 \frac1{|\mathcal P|^2}
 \sum_{\substack{p,q\in\mathcal P\\ p\ne q}} pq\!
 \sum_{\substack{\text{proper original octets}\\
      \ell\mid v,\ v\ne0;\ p\mid x_1-y_1,\ q\mid x_2-y_2}}
             e(-dv)\ \ge\ \frac{T}{\ell n^{o(1)}}.                 \tag{A1}
\]
Here the unshifted book is \(v=\sum_{i=1}^{2}(f(x_i)-f(y_i))\), and the shifted four roots have score \(-v\); “proper” means all eight actual roots are distinct. In particular, at least one *distinct* \(p,q\) has real signed mass \(\gg T/(\ell pq\,n^{o(1)})\) in this exact book. The sum is real by simultaneous signed reversal. For \(T=n^{5+\delta}\), the product \(pq\asymp n^{1+\delta-2\eta}\) is superlinear. There are no modular surrogate roots or reselection of \(d\).

**Positive launch at either endpoint.** For \(p\in\mathcal P\), let
\[
 U_p(\theta)=\sum_{r\bmod p}\left|\sum_{x\in A,\ x\equiv r(p)}
                  e(\theta f(x))\right|^2,\qquad V_p=U_p-n,\qquad
 W=\underset{p\in\mathcal P}{\mathbb E}\ pV_p .
\]
By block Cauchy, \(W\ge |F|^2-2Pn\), pointwise. Also \(G_{\ell,d}=\ell^{-1}\sum_{j\bmod\ell}G(\theta+d+j/\ell)\ge G(\theta+d)/\ell\). Write \(T_4=\int G\ll n^{2+o(1)}\), and let \(b^2=H(d)/(4T_4)\). The \(G(\theta)G(\theta+d)\)-mass where \(|F(\theta)|^2<b\) is at most \(b^2T_4=H(d)/4\). The same holds at the shifted endpoint. Thus both endpoints may be kept high on at least half the original correlation; in particular \(b\ge n\lambda/n^{o(1)}\gg Pn\). On this part \(W^2\ge G(\theta)/4\); everywhere \(G_{\ell,d}W^2\ge0\). Consequently
\[
 \int G_{\ell,d}W^2\gg H(d)/\ell.                                 \tag{A2}
\]
No equality between \(H(d)\) and \(T\) was used. One can apply the identical argument with the two books interchanged (and reverse the phase convention accordingly).

**The physical chords and their arithmetic.** Let \(r_p(u)\) count ordered actual pairs \(x\ne y\) with \(p\mid x-y\) and \(f(x)-f(y)=u\). These are the Fourier coefficients of \(V_p\), supported on \(p\mathbb Z\setminus\{0\}\). The nonzero genuine cubic chord multiplicity is \(n^{o(1)}\): its raw gap divides its nonzero score and each fixed raw gap leaves a nonzero quadratic in the starting root. Divisor averaging over the auxiliary dyad permits a density \(1-o(1)\) bank with
\[
 \|r_p\|_1\ll n^{2+o(1)}/P,\quad \|r_p\|_\infty\ll n^{o(1)},\quad
 \|r_p*r_p\|_2^2\ll n^{6+o(1)}/P^3.                            \tag{A3}
\]
The last estimate is Young's inequality and the preceding two. All averages over a prime dyad of size \(D^{1-o(1)}\) use the elementary bound that any nonzero integer of polynomial height is divisible by at most \(n^{o(1)}\) primes in the dyad; no average over zero coefficients is implicit.

Expand (A2) exactly as
\[
 \mathbb E_{p,q\in\mathcal P}pq
     \sum_{\ell\mid v}C_4(v)(r_p*r_q)(v)e(-dv).                   \tag{A4}
\]
For a nonzero score \(u\), each underlying raw difference is nonzero and hence has bounded prime divisor multiplicity. In the \(v=0\) term of (A4) the two nonzero chord scores are opposite; the weighted auxiliary average is at most \(n^{o(1)}\) per pair of literal chords. The number of such pairs is at most \(n^{2+o(1)}\) by the small nonzero chord multiplicity. This removes the whole center at cost \(n^{4+o(1)}\). It removes its equal-prime subpart at the same bound, because center coefficients and auxiliary weights are nonnegative. The condition on \(Q\) makes this a fixed power smaller than \(H(d)/\ell\).

**Remove equal auxiliary primes at nonzero \(v\).** For almost every \(\ell\asymp Q\) the following two bounds hold simultaneously:
\[
 \begin{split}
  \mathbb E_{p\in\mathcal P}\sum_{\substack{v\ne0\\\ell p\mid v}}
                  C_4(v)^2&\ll \frac{Tn^{o(1)}}{QP},\\
  \mathbb E_{p\in\mathcal P}\sum_{\substack{v\ne0\\\ell\mid v}}
                  (r_p*r_p)(v)^2&\ll\frac{n^{6+o(1)}}{QP^3}.
 \end{split}                                                     \tag{A5}
\]
In the first line, first restrict to \(\sum_{v\ne0,\ell\mid v}C_4(v)^2\ll Tn^{o(1)}/Q\) by the old-prime divisor average, and then use the auxiliary divisor average. In the second, apply the old-prime divisor average to (A3), summed over the bank, and use Markov with a divergent subpower tolerance. Since \(p\ne\ell\), the condition \(\ell p\mid v\) agrees with the intersection. The \(p=q\) contribution of (A4), restricted to nonzero \(v\), in absolute value is at most \(Pn^{o(1)}\) times the geometric mean of the lines of (A5): putting two copies of each \(p\) in the average gives \(p^2/|\mathcal P|\ll Pn^{o(1)}\). The error is therefore
\[
   \ll\frac{n^{3+o(1)}\sqrt T}{QP},
   \qquad
   \frac{\text{error}}{T/Q}\ll n^{o(1)}\,\frac{n}{\lambda P}
        \ll n^{-\delta+\eta+o(1)}.                              \tag{A6}
\]
No cancellation from these equal-prime terms is assumed.

**Remove every repeated actual root.** Without a mark the total number of nonproper octets is \(O(nT_6)\), where \(T_6=\int |F|^6\): for opposite signs the equal slot cancels, and for the same sign one uses \(|F(2\theta)|\le n\) with the other six factors. At nonzero \(v\) the average old-prime mark costs \(n^{o(1)}/Q\), and the independent auxiliary weighted average costs at most \(n^{o(1)}\) for each literal octet whose two raw gaps are nonzero. Thus for almost every old prime the repeated-label removal costs \(\ll n^{1+o(1)}T_6/Q\); by \(T_6\le(T_4T)^{1/2}\) its ratio to \(T/Q\) is \(\ll 1/\lambda\) up to subpowers. At \(v=0\) all repeats were already included in the center bound. Now (A2), (A4), and the three absolute removals prove (A1). The exceptional old primes are independent of \(d\); all upper bounds used absolute values before inserting its phases.

The same ledger at any \(d+j/\ell\) has exactly the same phases because \(\ell\mid v\); this does **not** assert that the unmarked \(H(d+j/\ell)\) is large. Nor can one replace a typical old prime by an arbitrary preselected prime. At \(T\asymp n^5\) the superlinear product and diagonal margins are unavailable, so this statement makes no endpoint claim. The missing receiver would have to use *both distinct auxiliary marks together* with the old balanced score relation: treating them as an early source menu throws away their \((pq)^{-1}\) density.


### Both books: four distinct auxiliary primes

The same argument marks *all four* opposite literal chords, two in each book, with **four different** auxiliary primes of size \(P\). Partition the good auxiliary primes into two disjoint positive-density banks \(\mathcal P_1,\mathcal P_2\); for instance, use two nonoverlapping fixed relative subintervals in the dyad. Let \(W_i=\mathbb E_{p\in\mathcal P_i}pV_p\). Replace the nonnegative integrand in (A2) by
\[
 W_1(\theta)^2\,
     \frac1\ell\sum_{j\bmod\ell}W_2(\theta+d+j/\ell)^2 .
                                                                    \tag{A7}
\]
It is everywhere nonnegative. Keep the \(j=0\) summand on the above genuine two-endpoint high set. Each \(W_i^2\) is there at least \(G/4\) at its own angle, since both \(|F|^2\) are at least \(b\). Thus (A7) has integral \(\gg H(d)/\ell\).

For \(i=1,2\), put \(b_i(v)=\mathbb E_{p,q\in\mathcal P_i}pq(r_p*r_q)(v)\). The integral is exactly \(\sum_{\ell\mid v}b_1(v)b_2(-v)e(-dv)\). Each fixed ordered four-root contribution in \(b_i(v)\) has two genuinely nonzero raw gaps, and independent auxiliary divisor averaging bounds their joint weight by a subpower. This gives, *coefficient by coefficient*,
\[
  0\le b_i(v)\le n^{o(1)} C_4(v),\qquad b_i(0)\ll n^{2+o(1)}.
                                                                    \tag{A8}
\]
The second bound also follows directly from the opposite nonzero genuine chord score condition. Hence the \(v=0\) term costs at most \(n^{4+o(1)}\). Remove equal-prime choices on either side by applying (A5)–(A6), since the Fourier coefficient supplied by the other side, either before or after its equal-prime cut, is nonnegative and dominated by (A8). The two banks are disjoint, so a prime used in one book cannot recur in the other. Finally, each of the four weighted independent auxiliary marks costs only a subpower per fixed literal octet (all four gaps are nonzero); the same \(\ll n^{1+o(1)}T_6/Q\) typical-old-prime bound removes every repeated root at \(v\ne0\).

It follows that on the same full-density old-prime bank and for the same \(d\), the normalized average over \((p_1,p_2)\in\mathcal P_1^2\), \((p_3,p_4)\in\mathcal P_2^2\), restricted to four different primes, of
\[
 (p_1p_2p_3p_4)
 \sum_{\substack{\text{proper original octets},\ 0\ne v,\ \ell\mid v\\
                  p_i\mid x_i-y_i\ (i=1,2,3,4)}} e(-dv)
 \quad\text{is}\quad \gg T/(\ell n^{o(1)}),                         \tag{A9}
\]
where \(v=\sum_{i=1}^2(f(x_i)-f(y_i))\) and the other two chord scores sum to \(-v\). The four-prime product is \(\asymp\lambda^4n^{-4\eta}\ge n^{2+2\delta-4\eta}\), superquadratic when \(2\eta<\delta\). This compares to the **raw height** at critical \(M=n^{2+o(1)}\), but the four divisibilities are on different raw gaps: (A9) does not make their product divide a single actual integer. It also does not assert a pointwise receiver at every auxiliary tuple, nor any new \(n^5\) upper bound.
