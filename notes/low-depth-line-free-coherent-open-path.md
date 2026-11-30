# Low-depth line-free coherent open paths with one fixed outer and varying q

This is a **pointwise-after-summing-q** obstruction for the pure cube, now at exact \(p\)-depth six. It does not give an energy-scale counterexample or an upper for the generic open-path count. It complements the [degree-three depth-nine witness](line-free-coherent-open-path-varying-q.md).

Fix \(0<\delta<1/4\), \(a=1/2+\delta/8\). There are arbitrarily large single sets \(A\subset[1,M]\), \(n=|A|\asymp\sqrt M\), and one fixed actual outer block with nonzero exact subtotal \(d\), one inert \(p\asymp n^a\), and **the prescribed constant \(m=11\)**. There are \(\gg n/\log n\) mutually endpoint-disjoint inner paths at the same exact \(d\), giving the full public predicate with this outer block. The inert open labels \(q\in[p,2p]\) vary. For each labelled comparison, every actual endpoint survives the \(pq\)-duplicate-cell deletion of the same \(A\); the corresponding rows are light. Both true blocks avoid every rational affine line in their scalar level. Every own-block cross-length is \(\asymp M\). Both blocks have distinct regular \(11\)-columns, and
\[
 v_p(d)=6,\qquad v_{11}(d)=1,\qquad v_q(d)=0.
\]
Both intended inner \(p\)-gaps, the actual top \(q\)-contact, and both marked \(11\)-gaps in each block have valuation one at their indicated primes. In particular the two true resultants have \(q\)-valuations one and zero. This rules out a uniform \(M^\eta n/p\) count after fixing the outer and \(p,m\) but summing \(q\) (for small fixed \(\eta\)), even with the line deletion and at depth six. Each single \(q\) has only \(O(n/q)\) paths in the construction. No growing \(m\), lower \(p\)-depth, or large averaged energy is claimed.

## 1. Two different normalized charts at the same exact level

Set \(r=5,\ s=6\), and use ordered signs \(\epsilon=(+,+,-,-)\). The inner quadratic chart is
\[
 I(z)=(rz+z^2-r^2,\ sz+s^2-z^2,\ rz-z^2+r^2,\ sz-s^2+z^2).
\]
Its signed cube sum is identically \(D_0=2(s^6-r^6)=62062\): expand the two symmetric differences of cubes, with pair offsets \(z^2-r^2\) and \(s^2-z^2\). Its ordinary defect is the nonzero constant \(2(s^2-r^2)\). On \(z\in[51/10,26/5]\) all four entries are positive, all mutual differences stay bounded away from zero, the square defect is a nonconstant cubic, and the two ordinary crossed gaps are
\[
 I_1-I_4=11-z,\qquad I_2-I_3=11+z.
\]
In particular both are linear and have sum \(22\).

Use a **different** rational outer chart. Let \(A_0(z)=(rz+s^2,sz-r^2,rz-s^2,sz+r^2)\), \(V=(r,s,r,s)\), and put
\[
 w_1=r,\quad w_2=r^3/s^2,\quad
 U_0=\frac{4r^2}{s(r^3+s^3)},\quad D_1=r^4 U_0,\quad D_2=-s^4 U_0,
\]
\[
 v(z)=z(w_1,w_2,w_1,w_2)+(D_1,D_2,-D_1,-D_2)/2+V .
\]
The added \(+V\) keeps \(\sum\epsilon_i A_{0i}(z)^2v_i(z)=0\), since \(V\) is the direction of the exact affine seed line. Put
\(\lambda(z)=-3\sum\epsilon_i A_{0i}(z)v_i(z)^2/(\sum\epsilon_i v_i(z)^3)\) and \(O(z)=A_0(z)+\lambda(z)v(z)\). The cubic in the tangent parameter has terms \(3Q u^2+C u^3\), proving \(\sum\epsilon_i O_i(z)^3=D_0\) identically. The cancellation \(w_1^2D_1+w_2^2D_2=0\) makes \(C(z)\) linear rather than quadratic. In exact integers the chart has common denominator
\[
 C_*D(z)=1152(1150875z+21032606),\qquad D(z)=U z+V_0,
\]
and all coordinate numerators \(N_i(z)\) are integer polynomials of degree three. For reference,
\[
 \lambda(z)=\frac{2823821z^2-50233392z-1104840000}{36828000z+673043392}.
\]
The two numerator leading coefficients, shared on roles \(1,3\) and \(2,4\), are distinct positive constants. As \(z\) becomes large positive, all four \(O_i(z)\) grow quadratically, and every own-block cross-gap grows linearly or quadratically with a nonzero leading coefficient. The ordinary defect is \(2(s^2-r^2)+\lambda(z)(D_1+D_2)\), eventually nonzero and unequal to that of \(I\). The square defect has a nonzero leading cubic coefficient proportional to \(w_1D_1+w_2D_2\ne0\), by grouping the two pairs of equal leading role. All these identities, signs, and degrees are checked in the [exact regression](../experiments/low_depth_line_free_coherent_open_path_checks.py). Thus fix a sufficiently large integer \(T\) so that for \(z\in[T,T+1]\) the outer is positive and distinct, its root coordinates all exceed \(41\), and its ordinary and square comparisons just stated hold. All constants from this paragraph stay fixed with \(N\).

### Local certificates

At \(z\equiv0\bmod121\) the rational outer coordinates are defined over the \(11\)-adic integers, reduce to \((4,7,7,4)\) modulo 11, and their two gaps \((1,4),(2,3)\) have valuation exactly one, by evaluating at \(z=0\bmod121\) in the unit denominator. These are its genuine outer \(11\)-stride pairs.

For the line obstruction, at \(z\equiv3\bmod17\) the inner gives \((16,11,14,8)\), and at \(z\equiv6\bmod17\) the outer gives \((5,16,9,6)\) with unit denominator. For each vector \(x\), a rational line in its fixed score through an integral realization would give a primitive integer direction \(w\); hence a nonzero projective direction modulo 17 satisfying
\[
 \sum\epsilon_i w_i^3=\sum\epsilon_i x_i^2 w_i=\sum\epsilon_i x_i w_i^2=0 .
\]
The exact projective enumeration yields respectively 21 and 17 directions on the first two equations, with **none** satisfying the third. The certificate persists after any unit common scale. This checks absence of **all rational affine lines** for both actual blocks, not just absence of the seed line.

## 2. Square denominator and critical-size integer scaling

Take large \(N\), put \(M=N^2\), and choose \(p\asymp N^a\) in the fixed progression
\[
 p\equiv-1\pmod {3UB},\qquad B=121\cdot17.
\]
These primes are inert. The fixed residue-class prime number theorem applies, and finitely many small primes or fixed coefficient factors may be excluded. Let \(\tau_0=363\), so \(\tau_0\equiv0\bmod121\) and \(\tau_0\equiv6\bmod17\). Choose a fixed positive \(E\equiv-(U\tau_0+V_0)\bmod UB\). It is prime to \(11\cdot17\), because \(D(\tau_0)\) is a unit at those primes. Choose a positive integer \(y\equiv1\bmod UB\) so that
\[
 \tau=\frac{j_*}{p}\in[T,T+1],\qquad
 j_*=\frac{E y^2 - V_0 p}{U}.
\]
Such \(y\)'s range over an interval of length \(\asymp\sqrt p\); the congruences give \(j_*\in\mathbb Z,\ j_*\equiv p\tau_0\bmod B\). Also \(0<y<p\) for large \(p\), \(E\) is \(p\)-unit, and \(j_*\) is a \(p\)-unit because \(Uj_*+V_0p=E y^2\). In rational arithmetic,
\[
 O_i(\tau)=\frac{p^3N_i(j_*/p)}{C_*p^2\, E y^2}.
\]
Here \(p^3N_i(j_*/p)\) is an integer and is a \(p\)-unit from its nonzero leading term. This is the key square-denominator specialization: the auxiliary denominator of order \(p\) does **not** require a further factor of order \(p\) in the horizontal scale.

Choose \(L\asymp cN\), \(c>0\) a sufficiently small fixed number, to be an integer multiple of \(p y\, C_* E\), with the multiplier a unit at \(p,11,17\). This is possible as \(p y\asymp p^{3/2}=o(N)\) and the other factors are fixed. Then \(v_p(L)=1\), \(11\cdot17\nmid L\) (in fact \(L\) is coprime to both), and the **fixed actual outer** \(L^2 O(\tau)\) is integral. Its coordinates are \(p\)-units from the displayed formula; its crossed \(11\)-gaps are \(p\)-units as well because the two role numerator leading coefficients are distinct. All outer coordinates are in \([1,M]\) by taking \(c\) small; its score is \(d=L^6 D_0\). In particular \(v_p(d)=6,\ v_{11}(d)=1\).

The inner actual four roots are \(L^2 I(t/L)\) for integers
\[
 51L/10\le t\le 26L/5,\qquad
 t\equiv16L\pmod{121},\quad t\equiv3L\pmod{17},\quad p\nmid t .
\]
These are visibly integral quadratics in \(t,L\), positive, distinct, and of height at most \(M\), at the same exact \(d\). The **own \(p\)-matching is crossed**, with actual gaps \(L(11L-t)\) and \(L(11L+t)\); both have exact \(p\)-valuation one. Their two actual \(p\)-row labels are \(t^2,-t^2\), distinct and nonzero. The inner crossed contacts relative to that \(p\)-matching are the same-role quadratic gaps \(2(t^2-25L^2)\) and \(2(36L^2-t^2)\). Both have exact \(11\)-valuation one: their respective relevant factors are \(t-5L\equiv 11L\bmod121\) and \(t+6L\equiv22L\bmod121\), while the complementary factors are units. Their two columns are \(25L^2,-25L^2\bmod11\). The \(p\)-gaps are \(11\)-units. This establishes actual coherent \(m=11\) contacts for precisely the desired opposite matchings, not a surrogate scalar congruence.

## 3. Many inert open \(q\)'s and the full public conditions

Take inert \(q\in[p,2p]\), except \(p\) and the primes dividing the fixed level factor \(D_0\), \(L\), or the numerators/denominators of the finitely many nonzero rational expressions
\[
 O_i(\tau),\qquad O_i(\tau)-O_j(\tau)\ (i\ne j),\qquad
 O_i(\tau)-25,\ O_i(\tau)-41,\ O_i(\tau)-19 .
\]
All have polynomial height in \(N\), and each excludes only \(O(1)\) such large primes. Nonvanishing comes from the chosen outer interval. There remain \(\gg p/\log p\) primes by the fixed residue-class prime number theorem. For every such \(q\) impose
\[
 t\equiv5L\pmod q,\qquad t\not\equiv5L\pmod{q^2}.
\]
The first is a simple root of the actual top-gap polynomial for **every** retained \(q\); no moving-field or discriminant density assertion is needed. The top gap now has \(q\)-valuation exactly one, while the other three gaps are \(q\)-units. The \(q\)-root residues are \(L^2(25,41,25,19)\), three distinct units; only the top roles share a class. No outer role shares any of these classes. The outer \(q\)-gaps and the level \(d\) are \(q\)-units by construction. Thus the true path is open and \(v_q(R)=1,\ v_q(R')=0\). The four inner and four outer roots occupy eight distinct \(pq\)-cells for each label: the only identical inner \(q\)-labels are on different \(p\)-rows. CRT gives \(\asymp L/q\) parameters in the specified real interval for each \(q\); the two extra exclusions \(p\mid t\) and the deeper \(q^2\) contact each cost at most \(O(1)\) (the interval has size \(o(pq)\) and \(o(q^2)\)). This yields \(\gg N/\log N\) labelled candidates. A true nonzero top gap supports only \(O(1)\) eligible \(q\)'s, so the bound has the same order on distinct parameters before further pruning.

Orient the whole equality with positive roots \((X_1(t),X_2(t),Y_3,Y_4)\) and negative roots \((X_3(t),X_4(t),Y_1,Y_2)\), where \(X=L^2I(t/L)\) and \(Y=L^2O(\tau)\). The whole ordinary defect is nonzero because the two block ordinary defects differ. No ordinary or square pair-sum exclusion holds identically in \(t\). Two moving roots on each side are handled by the nonzero inner ordinary and square defects, and no moving root on either side by the corresponding outer defects. For an ordinary comparison with exactly one moving slot per side, either the quadratic leading terms differ or the linear terms have different slopes \(rL,sL\). With exactly two moving slots on one side and only one on the other, their degree-two leading terms respectively cancel and do not cancel. Comparisons with a purely constant side are nonconstant on the moving side (the sum of both moving ordinary roots, with its quadratic terms cancelled, still has nonzero linear slope). For squares the degree-four coefficient counts moving slots; with one moving slot on either side the degree-three coefficients are proportional to \(\{r,-s\}\) on the positive roles versus \(\{-r,s\}\) on the negative ones, so none agree. Hence the pair exclusions remove only \(O(1)\) parameters.

For the designated triple, the right side of \(z^3=X_1(t)^3+X_2(t)^3+Y_3^3\) has degree **five**: the degree-six terms cancel, and the degree-five coefficient is \(3(r+s)L\ne0\). Therefore it cannot be a polynomial cube over \(\mathbb C\), nor a cube of a rational function. The plane curve is absolutely irreducible (a reducible cubic over \(\mathbb C(t)\) would have a root), of degree five. The [Bombieri–Pila uniform bound](https://people.maths.ox.ac.uk/pila/Ovals.pdf) counts \(O_\eta(M^{1/5+\eta})\) integer points with actual \(t,z\) in a box of side \(O(M)\), including any outside root \(z\in[1,M]\). With bounded labels per actual parameter this is \(o(N/\log N)\) for small \(\eta\). The eight roots are already distinct by \(pq\)-cell separation. Thus every retained pair can be required to satisfy the full public predicate.

## 4. One actual input and all its pair-dependent deletions

Use the common pool of integer parameters in the real interval with the basic \(p,121,17\) conditions of §2, not one independently generated input at each \(q\). For any candidate comparison and any one of its eight used \(pq\)-cells, each of the four inner roles can share the cell for at most four pool parameters: its congruence at \(p\) is degree two with nonzero leading term \(\pm t^2\), and its congruence at \(q\) is also quadratic with unit leading term. CRT and pool length \(O(N)<pq\) give at most one actual \(t'\) per pair of residue solutions. Thus at most \(8\cdot4\cdot4=128\) other parameters can conflict with any candidate, including the fixed outer cells.

Sample all pool parameters independently with probability \(1/2\), keeping the fixed outer. By linearity there is one sample for which \(\gg N/\log N\) of the actual candidate labels have their parameter kept and every competitor absent, each event having probability at least \(2^{-129}\). Select one \(q\) for each such parameter and greedily ensure mutually endpoint-disjoint inner blocks, losing only an absolute factor because a fixed integer root has at most two preimages per role. Drop the other sampled parameters. The number of selected labels is \(O(N/\log N)\), by the prime count and the \(O(L/q)\) bound per prime.

Pad by positive integers in \([1,N]\), omitting multiples of \(p,11\), of all used \(q\)'s, and the used \(pq\)-cells of every selected comparison (including its fixed outer). Since \(pq>N\), each prohibited cell deletes at most one padding root; there are \(O(N/\log N)\) such cells. Multiples of used \(q\)'s cost \(O(N/\log N)\) as well. The fixed \(11\)-deletion costs only a constant fraction. Hence \(n\asymp N\); both the chart roots and padding have \(O(1+N/p)\) or \(O(1+N/q)\) per \(p\)- or \(q\)-row respectively, by the same congruence degree bound. At fixed 11 the standard light cap holds for large \(n\) (even \(O(n/11)\) with an absolute constant). The actual \(pq\)-duplicate deletion at any marked pair now retains all eight used roots for its particular comparison. This isolates real root memberships simultaneously and is not a modular-model construction.

All statements concern this marked pointwise count at a single exact level and one actual outer. The charts themselves are supplied low-dimensional global algebraic families, and their negligibility at the **averaged** forced scale is consistent with the [global chart square-mean cut](global-algebraic-cubic-fibre-square-mean.md).
