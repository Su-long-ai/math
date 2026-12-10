# Critical-height cubic rings: the same coarse rows and true ordinary-prime tape do not fix a quadratic next-digit sign

**The unrestricted cubic eighth moment is OPEN.** This is a genuine integer counterfamily to a local implication, not a model of excess eighth mass. Two disjoint actual positive pure-cubic octets can have the same four \(q\)-rows and the same complete ordinary raw data to fixed depths at actual primes \(p_1,p_2,\ldots\), yet have opposite quadratic signs on each of their four true \(q\)-gap first digits. The two original cycle levels need not agree as exact integers, and a whole third true chord is not shared. The extra near-square-root \(s_i\) labels and inherited signed weight concentration of a mixed supplier are not asserted. The fixed \(q\)-progression version in §§1–3 uses radial coarse \(p\)-rows. Section 4 also gives a separate nonradial version with genuinely growing \(p_1,p_2\), at an actively constructed \(q\), not at a freely prescribed supplier prime.

The parameter \(n\) below is ambient alphabet size, not the number of roots in a single fixture. Take \(q\asymp n^{1/2+\beta}\) for a sufficiently small fixed \(\beta>0\), and critical height \(M\asymp n^2\). We can use every sufficiently large prime
\[
                   q\equiv 5\bmod 24,\qquad q\equiv1\bmod31.
\]
These are compatible fixed progressions. Thus \(\chi_q(2)=-1\), cubing permutes \(\mathbb F_q\), and \((-31/q)=1\). Work with primes outside the finitely many small exceptions and choose
\[
           2k^2+3k+5=0\bmod q.
\]
Write \(N(u,v)=u^2+uv+v^2\), \(N_k=1+k+k^2\). Both \(k,N_k\) are units: the second assertion follows by subtracting \(2N_k\) and testing \(k=-3\), which gives \(N_k=7\).

## 1. Exact integer, degree-four output

Given four arbitrary actual integer seed pairs \((u_i,v_i)\), put
\[
 K=3\sum_i(u_i+v_i)N(u_i,v_i),\qquad L=\sum_i(u_i^3-v_i^3),\qquad
 X_i=Ku_i-L(u_i+2v_i),\quad Y_i=Kv_i+L(2u_i+v_i).
\]
Then \(\sum_i X_i^3=\sum_iY_i^3\) exactly. In fact with \(A_i=u_i+v_i,\ B_i=u_i-v_i\), the sum and difference on output are \(K A_i+L B_i,\ K B_i-3L A_i\). Consequently \(3(X_i+Y_i)^2+(X_i-Y_i)^2=4(K^2+3L^2)N(u_i,v_i)\), so summing the cubic differences gives
\[
 (K^2+3L^2)\left(K\sum_i B_iN(u_i,v_i)-3L\sum_i A_iN(u_i,v_i)\right)=0.
\]
The companion actual integer seeds are obtained by the fixed integral map \(A(u,v)=(v,2u)\), and the same formulas give \(X_i',Y_i'\) with a genuine independent exact cubic equality. They are not merely a reorientation of the first actual octet.

## 2. The genuine first digit and its change

Take every seed in the integer lattice \(v_i=k u_i+q V_i\), put \(U_i=u_i\bmod q\), \(S=\sum U_i^3,\ T=\sum U_i^2 V_i\) modulo \(q\). Expanding the **integer** polynomials first modulo \(q\), then modulo \(q^2\), gives
\[
 \begin{split}
    R_i=X_i=Y_i\bmod q&=2N_k^2 S U_i,\\
    d_i=(X_i-Y_i)/q\bmod q&=6N_k(U_iT-S V_i).               
 \end{split}                                                                    \tag{1}
\]
For clarity, the linear \(q\)-terms in \(K,L\) are \(3(2+4k+3k^2)T\) and \(-3k^2 T\), respectively. Use \(X_i-Y_i=K(u_i-v_i)-3L(u_i+v_i)\) to get the second formula. The integer carry is present in \(V_i=(v_i-k u_i)/q\); merely replacing \(v_i\) by its residue would discard it.

For an integral linear map \(A=\begin{pmatrix}a&b\\c&d\end{pmatrix}\) on the seed pairs, put \(z=a+bk\ne0\bmod q,\ k'=(c+dk)/z\bmod q\), with an arbitrary integer lift of \(k'\). On the companion, \(U'=zU\), \(V'=J U+\det(A)V/z\bmod q\) with the same integer \(J=(c+dk-k'(a+bk))/q\) for every \(i\). Thus the quantity \(U_iT-S V_i\) transforms by \(z^2\det A\). Comparing row and digit formulas gives the exact relations
\[
            R'_i/R_i=\left(N(A(1,k))/N_k\right)^2,\qquad
            d'_i=\det(A)\frac{N(A(1,k))}{N_k}\,d_i .                              \tag{2}
\]
For the chosen map \(A(u,v)=(v,2u)\), the norm ratio is \(-1\), since \(N(A(1,k))+N_k=2k^2+3k+5\), and the determinant is \(-2\). Hence \(R'_i=R_i\), \(d'_i=2d_i\) for all four true chords. For \(S\ne0\) the map from the four \(V\)'s to \(d\) has rank three with kernel \(\mathbb F_q\,U\); its image is precisely \(\sum_i U_i^2 d_i=0\). If every \(U_i\ne0\), any three digits are independent in this algebraic tangent model. This is not an assertion that the physical height box surjects onto every residue triple.

## 3. Physical height, true cyclic prime marks, and equal observed tape

The lattice \(\mathcal L_q=\{(u,v)\in\mathbb Z^2:v\equiv ku\bmod q\}\) has covolume \(q\). The positive definite fixed binary form \(2v^2+3uv+5u^2\) is a nonzero multiple of \(q\) on every nonzero lattice vector, so the shortest vector has length \(\gg\sqrt q\); by the elementary lattice pigeonhole bound it also has length \(O(\sqrt q)\). Complete a primitive shortest vector to a basis and reduce the other vector's parallel component: its perpendicular component has length \(q/\lambda_1\), giving two actual integer basis vectors of length \(O(\sqrt q)\). Their determinant is \(\pm q\), so the change from their integer coordinates to \((u,(v-ku)/q)\) is unimodular, in particular invertible mod \(q\).

Take \(H\asymp n^{1/2}\) and choose seed lattice coordinates in boxes of side \(cH/\sqrt q\) mapping inside a sufficiently small relative neighbourhood of \((H,10H)\) in each pair. At the proportional centre the two output coordinate values are \(8\cdot111^2 H^4\) and \(8\cdot124^2 H^4\), respectively. By real continuity there are separated fixed intervals for the two outputs, both contained in one positive shell with upper to lower ratio less than two. If a fixed dyadic convention is required, first choose a dyadic \(M_0\asymp H^4\), then adjust \(H\) by a fixed factor so the first centre is \(1.35M_0\); the second is then less than \(1.7M_0\). Narrow the boxes to put all roots in the same fixed \([M_0,2M_0)\). The adjusted \(H\asymp n^{1/2}\) and actual critical height \(M\asymp H^4\asymp n^2\) are unchanged at scale.

Let \(B=\prod_j p_j^{e_j}\), for a fixed number of distinct true small primes \(p_j>7\), exponents \(e_j\ge2\), \(q\nmid B\), and
\[
                            B\ll n^{1/4-\beta/2-\xi}
\]
for some fixed \(\xi>0\). At each \(p=p_j\) impose the actual integer seed congruences
\[
                 u_i\equiv A_i,\quad v_i\equiv-3A_i\bmod p^{e_j},
                 \qquad A_i\equiv1+pi\bmod p^2,\quad i=1,2,3,4.
\]
Since \(\det(\mathcal L_q)=\pm q\) is a unit mod \(B\), these determine one legitimate residue in each lattice coordinate (not a nonphysical independent output assignment). Each coordinate box still has \(\gg n^\xi\) elements of its assigned residue and distinct reductions mod \(q\). The fixed nonzero polynomial
\[
 S\prod_i U_i\,\prod_{i<j}(U_i^2-U_j^2)\,
   \prod_i(U_iT-S V_i)
\]
can be kept nonzero there: in the eight independent lattice-coordinate variables its pullback is nonzero, and the elementary finite-grid polynomial zero bound applies when each grid side contains more points than its degree. More generally one may avoid a fixed finite number of other tests with nonzero pullbacks; they may not be arbitrary pointwise predictors built after reading the complete roots. Thus the four \(R_i\)'s are units with pairwise different squares, all \(d_i,d_i'\ne0\), and all eight actual roots in each octet are distinct. The two separated real output intervals keep all sixteen actual roots distinct while in the same one-sign shell. One may pad their union to a true alphabet of size \(n\) in that shell if desired, e.g. with a consecutive interval avoiding the sixteen roots. At the stated subcritical \(p,q,pq\) scales its usual raw row caps hold up to \(O(16)\).

At every given \(p_j^{e_j}\), the seed directions in the two inputs are \((1,-3)\) and \((-3,2)\) times the very same \(A_i\), both with norm \(7\). Thus the **entire** observed raw tape agrees:
\[
 X_i=Y_i=X_i'=Y_i'\equiv 98\Big(\sum_h A_h^3\Big) A_i\bmod p_j^{e_j}.
\]
At \(q\) all four \(X_i,Y_i\) edges (and companion edges) have exactly depth one by (1). At each \(p_j\) the four actual bridges \(Y_i-X_{i+1}\), indices cyclic, have exactly depth one as well, since \(A_i-A_{i+1}\) is \(p_j\) times a nonzero residue. These are the actual alternating \(p_j,q\) rings, with the exact scalar equalities already proved. In the \(p,q,p\) path \((Y_4,X_1,Y_1,X_2)\) the true exact signed score \(t=X_1^3-Y_1^3+X_2^3-Y_4^3\) satisfies \(q\nmid t\) since its residue is \(R_2^3-R_4^3\), and \(v_{p_j}(t)=1\) by the displayed tape. The same assertions hold for its companion. Thus even the actual level's reductions mod \(Bq\) coincide. The first \(p_j\)-rows are radial (all four coincide mod \(p_j\)); we do not claim the analogous pair with distinct coarse \(p\)-rows.

Finally for every true \(q\)-edge, \(\chi_q(d_i')=-\chi_q(d_i)\). Its actual cubic-score quotient \((X_i^3-Y_i^3)/q\equiv3R_i^2 d_i\) also changes quadratic sign. Add the two nonzero polynomial tests \(\sum_i d_i\ne0\) and \(\sum_i R_i d_i\ne0\) to the seed grid: the respective coefficient rows \(1\) and \(R\) are not proportional to the tangent normal \(U^2\) as soon as the \(U_i\)'s are units with distinct squares. Thus even the **whole ordinary and squared signed defects**
\[
 \frac{\sum_i(X_i-Y_i)}q\bmod q,\qquad
 \frac{\sum_i(X_i^2-Y_i^2)}q\bmod q
\]
can both be live and change quadratic sign. A homogeneous next-digit word of odd degree changes sign if its coefficients are functions of the same coarse tape, and all needed denominators are units; a word of even degree is not shown to flip. In particular no assertion is made about an unrelated exact literal rational word merely because it is signed. A deterministic test seeing only \(q\)-rows and the above ordinary prime tape cannot read this signed digit on all such physical records. A mask also given the *exact* scalar level, the true fourth or third chord, or the full \(q^2\) tape is a different test. The global true sampler in [the locked-ring branch](locked-q-row-octagons-or-large-q-hexagons.md) may retain original independent \(s\)-marks and additional weights and must still be analysed on its genuine stock. This note does not remove or replace any of those requirements. The companion and original need not have the same exact scalar \(t\) or a common actual complete chord, which also prevents using this family as a counterexample to the [early full-chord receiver](support-score-container-original-raw-energy.md#7-adaptive-true-gap-operators-and-near-height-windows-on-the-same-eight-paths).


## 4. Nonradial extension with two genuine simultaneous growing ordinary primes

It is possible to keep **all four coarse \(p_j\)-rows pairwise distinct** and still keep the two entire \(p_j^{e}\) tapes identical. This version chooses a different companion map and a prime whose splitting is actually proved; the fixed \(q\)-progression of §§1–3 is not used here.

Choose distinct \(p_1,p_2\asymp V_0\) greater than seven where \(-2\) is a square (fixed residue classes), and fix \(e\ge2\). For \(B=p_1^e p_2^e\), take \(0<c\le3B\) with \(3\mid c\) and \(-2c^2\equiv1\bmod B\) by Hensel/CRT. Put \(D=-2c^2\) and use the integral companion map
\[
                         A(u,v)=(u,Dv),\qquad A\equiv I\bmod B .
\]
Its norm-negative slope condition is
\[
 2+(1+D)k+(1+D^2)k^2=0\bmod q,\qquad \Delta=-7D^2+2D-7.
\]
The square class of \(\Delta\) is independent of \(2,-3\): it is negative and odd and coprime to \(3\), so cannot be \(1,2,-3,-6\) modulo rational squares. Thus the three requested quadratic symbols \(\chi_q(2)=-1,\ \chi_q(-3)=-1,\ \chi_q(\Delta)=1\) occur in some reduced progression of modulus \(O(|\Delta|)\), by quadratic reciprocity and the independent characters on its unit group. To find an actual \(q\) at a scale *sufficiently larger than* \(V_0\), take an additional prime \(R\asymp V_0^E\) greater than that modulus and add \(q\equiv(R+1)/2\bmod R\). By [Linnik's least-prime theorem in Xylouris's uniform form, Theorem 1.1 and first sentence of the Introduction](https://www.impan.pl/shop/en/publication/transaction/download/product/83078#page=2),
\[
                      V_0^E\ll q\ll V_0^{L_0(E+8e)+o(1)}
\]
with the same effective absolute constant for every reduced residue and modulus, and \(L_0=5.18\) being sufficient. The lower bound follows from the specified actual residue modulo \(R\), not from a dyadic prime theorem. Take \(E\) a sufficiently large fixed constant in terms of \(e,\beta\). This actively chooses a construction prime. It cannot be used to claim that primes independently sampled from a native supplier hit this progression.

At this actual \(q\) the slope has a root. For all sufficiently large \(V_0\), the lower power bound exceeds the absolute nonzero integers \(2,3,B,c,D,D-1,1+D^2,D^2+D+1,\Delta\) in magnitude, so none supplies an exceptional divisor; \(q\ne R\) also follows from its reduced residue. The \(p_j\)'s throughout are small ordinary bridge primes, not the superlinear lag primes of a different supplier. Its \(N_k\) is a unit: if \(N_k=0\), subtract \( (1+D^2)N_k\) from the slope equation to get
\[
               1-D^2 +(D-D^2)k=(1-D)(1+D+D k)=0 .
\]
For \(q\gg |D|^2\), \(D\ne1,0\bmod q\), so \(k=-(1+D)/D\bmod q\). Its substituted norm is \((D^2+D+1)/D^2\ne0\bmod q\), contradiction. Hence (1) and (2) apply, with the norm ratio \(-1\) and digit multiplier \(-D=2c^2\), again a genuine quadratic nonsquare. The prime is inert for cubing by \(\chi_q(-3)=-1\).

The congruence lattice still has covolume \(q\). The fixed-at-this-step positive definite real quadratic form
\[
                  2u^2+(1+D)uv+(1+D^2)v^2
\]
is a nonzero multiple of \(q\) on its nonzero vectors and has coefficients \(O(D^2)\). The same argument gives a basis of lengths \(O(|D|\sqrt q)\). With \(H\asymp q^{1/(1+2\beta)}\), take physical seed pairs in small adapted boxes around \(u=H,\ v=\epsilon H/|D|\) for a sufficiently small fixed positive \(\epsilon\). At the proportional centre, \(A\) changes \(v\) to \(-\epsilon H\); the two quartic output scales differ by a fixed factor strictly between \(1/2\) and \(1\), uniformly in \(D\). The physical boxes can be chosen narrow enough to preserve positivity, separated intervals and a common upper-to-lower shell ratio below two. Each inverse-coordinate grid has room of side \(\gg H/(D^2\sqrt q)\) before CRT. Since \(|D|\ll V_0^{4e}\), \(B\ll V_0^{2e}\), and \(q\gg V_0^E\), the side after the prescribed CRT is still at least a fixed positive power of \(q\) for sufficiently large \(E\), and distinct mod \(q\). The unimodular change to \((u,(v-ku)/q)\) and all finite-grid exclusions above apply without change. After a fixed-factor adjustment put the first real centre at \(1.5M_0\) for dyadic \(M_0\asymp H^4\); for small fixed \(\epsilon\) both narrow disjoint real intervals lie in the same fixed \([M_0,2M_0)\). As in §3, fill the shell with other distinct integers to make an actual alphabet of cardinality \(n\); this in no way restricts the other records the resulting alphabet may produce. With \(n\asymp H^2\) this gives the same critical height \(M\asymp n^2\), \(q\asymp n^{1/2+\beta}\), and \(p_j=n^{a+o(1)}\) along a subsequence for a fixed \(a>0\). Both \(p_j\)'s are comparable to each other, but no exact predetermined \(a\)-dyadic supplier bank is claimed.

Here is a nonradial actual \(p_j^e\) tape. At each \(p=p_j\), set \(u_i\equiv a_i,\ v_i\equiv a_{i+1}+p b_i\bmod p^e\), cyclic \(a_i=i\in\{1,2,3,4\}\), with
\[
   a_{i+1}^2 b_i\equiv+1\quad(i=1,4),\qquad
   a_{i+1}^2 b_i\equiv-1\quad(i=2,3)\pmod p.
\]
Then \(L\equiv0\bmod p^2,\ K\equiv1440\bmod p\), a unit. Modulo \(p\) the four bridge rows are \(K a_{i+1}\), pairwise distinct. Each bridge \(Y_i-X_{i+1}\equiv K p b_i\bmod p^2\) has exact depth one. The above actual path score \(t\) satisfies \(t/p\equiv-6K^3\ne0\bmod p\), since exactly bridges \(i=1,4\) appear with these signs. Because \(A\equiv I\bmod B\), the two complete physical output tapes agree mod \(B\) with these genuine distinct rows and depths. At \(q\) all four coarse rows likewise agree, each actual ordinary contact has exact depth one, the displayed nonprincipal signs are opposite, and \(q\nmid t,t'\). This removes the radial caveat of §3, not the exact-\(t\), complete-third-chord, or unsupplied-\(s_i\) caveats.
