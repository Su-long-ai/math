# Critical-height cubic rings: the same coarse rows and true ordinary-prime tape do not fix a quadratic next-digit sign

**The unrestricted cubic eighth moment is OPEN.** This is a genuine integer counterfamily to a local implication, not a model of excess eighth mass. Two disjoint actual positive pure-cubic octets can have the same four \(q\)-rows and the same complete ordinary raw data to fixed depths at actual primes \(p_1,p_2,\ldots\), yet have opposite quadratic signs on each of their four true \(q\)-gap first digits. The two original cycle levels need not agree as exact integers, and a whole third true chord is not shared. The extra near-square-root \(s_i\) labels of a mixed supplier, nonradial \(p\)-rows, and inherited signed weight concentration are not asserted.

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

Take \(H\asymp n^{1/2}\) and choose seed lattice coordinates in boxes of side \(cH/\sqrt q\) mapping inside a sufficiently small relative neighbourhood of \((H,10H)\) in each pair. At the proportional centre the two output coordinate values are \(8\cdot111^2 H^4\) and \(8\cdot124^2 H^4\), respectively. By real continuity there are separated fixed intervals for the two outputs, both contained in one positive shell with upper to lower ratio less than two. All actual raw roots have height \(M\asymp H^4\asymp n^2\).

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
