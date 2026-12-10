# Same-level signed raw differences: exact moment decoder and a single-native affine-plane upper

**Only a receiver; the unrestricted eighth moment and a matching upper for the long signed trace remain open.** Work on the original physical graph of [the long first-active circulation](https://github.com/Su-long-ai/math/blob/main/checkpoints/original-long-first-active-native-circulations.md#A-long-circuit-on-one-exact-C-with-4ell-private-roots), with rows \(E=(x,y,u,v)\), \(G=f(x)-f(y)\), \(R=f(u)-f(v)=G-C\), one exact \(C\), and \(f(X)=X^3+\kappa X\) in the fixed depressed chart. All actual raw endpoints on a retained edge are distinct, and the large native \(p\)'s use the old globally signed-score-clean raw alphabet (also remove its ordinary fixed zero/initial exceptions). In particular distinct raw residues are not equal up to sign. The native mark of an edge still divides the true \(t=G(E)-G(F)\); this note introduces no new prime or phase. Write \(\mathcal L=n^{o(1)}\) for the genuine divisor losses. The established two-incident-prime exact CRT readout **when the first-active digits are already known** is [9266c12f](https://github.com/Su-long-ai/math/blob/9266c12f/checkpoints/original-all-amplitude-positive-native-shell-and-four-prime-circuits.md); the different result here uses polynomial differences in the true raw rows.

## 1. The exact two signed ordinary moments have an elementary divisor inverse

Set
\[
 j=x-y,\quad k=u-v,\quad L=j-k,\quad W=x^2-y^2-u^2+v^2.
\]
These are on the actual signed raw slots, not the reduced masked cubic scores. Also put \(B=y+u,\ X=x-v,\ Y=y-u\), so \(x+v=B+L\). Expanding the cubic equation and the second moment gives
\[
 X^2-Y^2=2W-2BL-L^2,\qquad
 4C=L^3+4\kappa L+3L(X^2-B^2)+6BW.
\]
If \(L\ne0\), completing the square gives the exact integer identity
\[
 3\big[(LX)^2-(LB-W)^2\big]
       =L(4C-L^3-4\kappa L)-3W^2.                             \tag{1}
\]
If the right-hand side is nonzero, its genuine divisors give \(\mathcal L\) possibilities for the two linear factors, hence for \(B,X\); then \(Y\) has at most two signs, and all four actual roots are read. If the right-hand side is zero, \(X=\pm(B-W/L)\) and \(Y=\pm(B+L-W/L)\). In the two unordered pairs of actual roots, the value \(B+L/2-W/(2L)\) is in **both** pairs, forbidden by raw privacy. This does not use positivity outside the signed raw chart.

If \(L=0\) and \(C\ne0\), then \(4C=6BW\), so \(B,W\) come from an actual nonzero factorization, and \(X^2-Y^2=2W\ne0\) is another. In particular all \(L=0\) rows at one nonzero \(C\) have total count \(\mathcal L\), without specifying \(W\). We obtain \(\mathcal L\) true rows for each prescribed exact \((C,L,W)\), without prescribing the upper score. All coefficients have polynomial height; the result is independent of any assumption on the distribution of these moment labels.

There is also a very short native two-moment version. Write \(Z=j(x+y)\) and
\[
 P_g(z)=-z^4-4\kappa z^2+4gz .
\]
The original nonzero chords give, modulo the same large \(p\),
\[
 3Z^2=P_G(j),\qquad
 6WZ-3W^2=P_G(j)-P_{G-C}(j-L).                               \tag{2}
\]
Prescribe \((G,C,L,W)\bmod p\) with \(C\ne0\bmod p\) and the two genuine chord gaps units. If \(W\ne0\), solve for \(Z\) and substitute: for \(L\ne0\) the difference is genuinely cubic with leading coefficient \(-4L\), so the equation has nonzero degree 6; for \(L=0\) it is \(4Cj\), and substitution leaves the genuine quartic. If \(W=0\) the difference equation is degree 3 or 1, and each \(j\) then allows at most two \(Z\)'s. Recover \(x+y=Z/j,\ u+v=(Z-W)/(j-L)\), hence all four residues, at most six tuples. Old global raw injection makes each at most one actual physical row. This finite-difference receiver does not turn the first-active \(t/p^e\) into a horizontal moment.

## 2. After a cheap actual peel, any late affine plane has bounded native fibres

For the old \(p\)-source at fixed exact \(C\) and any native \(G\bmod p\), consider the genuine modular raw row equations
\[
 f(x)-f(y)=G,\qquad f(u)-f(v)=G-C .
                                                                    \tag{3}
\]
We claim that, after the deletion budget below, **any affine 2-plane over \(\mathbb F_p\)** has at most \(O(\mathcal L)\) eligible actual rows in this bin, even if the plane is chosen after seeing the source, the complete bank and all weights. Two independent raw affine congruences at this same \(p\) therefore replace a second CRT prime in a receiver. If a third raw degree of freedom is available instead, the argument does not infer the additional affine congruence for free.

Every nonzero native chord score is already geometrically irreducible, including its possible singular cubic fibres. A reducible projective cubic would have a line component; it is not the line at infinity because the restriction there is \(x^3-y^3\not\equiv0\). An affine line component would give a nonconstant affine-linear pair \(x=a t+b,\ y=c t+d\) with \(f(x)-f(y)\) constant and nonzero. The cubic terms imply \(c=\omega a\ne0\) for a cube root of unity and the quadratic terms then imply \(d=\omega b\). The cubic part cancels identically, and constancy of \(\kappa(1-\omega)x\) forces it to vanish. This contradicts the native nonzero score. Old signed-score injection provides that nonzero score for each chord in (3). Thus no separate singular-score deletion is needed; \(p>3\), and in the nonpure case \(p\nmid \kappa\), are only fixed exclusions.

Let \(\Pi\) be the late plane. If either projection to its actual chord's two raw slots has rank 0, those two residues are fixed; old injection reads at most one actual physical pair, and exact \(C\) fixes the opposite **integer** score, giving \(\mathcal L\) actual completions. If a projection has rank 1, its score along that line is nonconstant or identically 0: for affine-linear \(x,y\), cancellation of leading cubic and quadratic implies that the two whole affine-linear forms are proportional with ratio a cube root of unity; in the nonpure case vanishing of the linear coefficient then gives equality. Thus a nonzero native score gives at most three projected pairs, each costing \(\mathcal L\) as before.

In the remaining case both projections have rank 2, so the plane is a nonsingular affine graph \((u,v)=M(x,y)+z_0\) over \(\mathbb F_p\). The two polynomial equations of (3) have at most nine points by Bézout, unless the two degree-three polynomials on the plane are proportional (geometric irreducibility of the upper one). Write the proportionality as
\[
 f(u)-f(v)-(G-C)=\alpha(f(x)-f(y)-G),\qquad \alpha\ne0.         \tag{4}
\]
The quadratic terms are \(3u_0 \ell_1^2-3v_0\ell_2^2\) for independent linear forms \(\ell_1,\ell_2\), so \(z_0=0\). In particular \(G-C=\alpha G\).

- **Nonpure.** The linear term gives \(u-v=\alpha(x-y)\), and dividing the cubic term by this linear form gives \(u^2+uv+v^2=x^2+xy+y^2\). In the coordinates \(x+y,x-y\) the latter is \(3(u+v)^2+\alpha^2(x-y)^2=3(x+y)^2+(x-y)^2\). Independence and comparing coefficients force \(u+v=\pm(x+y)\), \(\alpha^2=1\). With \(C\) a unit only \(\alpha=-1\) is possible; the two arrangements \((y,x)\) and \((-x,-y)\) exactly violate old raw or signed-score privacy. They do not leave a bad live plane.

- **Pure, including split primes.** Over the algebraic closure the projective graph permutes the factors of \(x^3-y^3\), i.e. the three roots \(1,\omega,\omega^2\) in the ratio \(x/y\). The six maps \(z\mapsto\omega^i z,\omega^i/z\), \(i=0,1,2\), already realize every permutation, and a projectivity is determined by these three points. Thus on an exceptional row one has \(u y=\omega^i v x\) or \(u x=\omega^i v y\) modulo the old \(p\). In the nonsplit case only the rational possibilities occur for unit raw coordinates. In either case peel if \(p\) divides one of the four genuine integer polynomials
\[
 \begin{array}{ll}
 uy-vx,& (uy)^2+(uy)(vx)+(vx)^2,\\
 ux-vy,& (ux)^2+(ux)(vy)+(vy)^2 .
 \end{array}                                                       \tag{5}
\]
The two quadratic norms are positive and nonzero over the true integers, since all chart roots are nonzero. If \(uy-vx=0\) exactly then \((x,y)=h(a,b), (u,v)=k(a,b)\) for one primitive true pair, so \(C=(a^3-b^3)(h^3-k^3)\). If \(ux-vy=0\), the lower pair is \(k(b,a)\) and \(C=(a^3-b^3)(h^3+k^3)\). Fixed nonzero \(C\) in either case gives only \(\mathcal L\) actual rows, by its divisors followed by the true nonzero sum/difference of two cubes bound on each factor. No division in \(\mathbb F_p\) is being lifted to that exact conclusion.

This proves the stated late-plane bound on the original physical residues. It is an arithmetic upper for a supplied affine label pair; it does not use a typical-multiplier average, and it cannot be misapplied to two labels at different primes without proving that they hold modulo the same one.

### Paying the peel against the actual first-active norm

At fixed nonzero exact \(C\), let \(M\) be the original dimension and \(d\) the original one-prime degree bound from the pretrimmed chord bins, as in the long theorem. The exact pure homotheties above cost \(\mathcal L\) rows, and no extra nonpure rows need to be removed. Apart from these, every removed row-prime combination is witnessed by \(p\) dividing one of a fixed number of **nonzero** polynomial-height integers in its actual raw coordinates/scores. Each true row has \(O(1)\) such large prime names, with no hidden choice depending on the late plane. Removing these marked edges and the exact exceptional rows changes the actual normalized first-active matrix \(J_C\) by a matrix with squared Hilbert–Schmidt norm \(\ll\mathcal L Md\): a row-prime costs at most \(\mathcal L d\) marked neighbors, an exact removed row costs at most \(\mathcal L M\) over the bank, and the absolute multiplicity on any pair of true rows is \(\mathcal L\). This does not take an arbitrary unpriced pruning after signed selection. On the chosen high level the long theorem has \(\|J_C\|_{S^\ell}\gg M/(\mathcal L\sqrt K)\) with \(Kd\ll M\) by a fixed power. Thus the perturbation of the same actual weights is \(o(\|J_C\|_{S^\ell})\), and the same private rainbow role argument still applies to the cleaned graph. The peel does not establish that these cleaned cycles acquire any affine labels.

## 3. What an actual plane carrier could pay, and the missing splice

Over the real numbers a genuine affine plane cannot lie in the nonzero fixed-\(C\) cubic surface \(f(x)+f(v)-f(y)-f(u)=C\). To see this without a general surface theorem, group the four homogeneous direction forms into projective directions. Up to four distinct binary linear forms have linearly independent cubes (Vandermonde on the binary cubic moment curve). Each active direction therefore has at least two forms, and an affine plane has at least two independent directions: exactly two groups of two. In a group the cubic coefficients force equal slopes across opposite signs or opposite slopes within the same sign. The quadratic term then forces equal offsets, or opposite offsets, respectively. Each group cancels as a whole because \(f\) is odd, so an identically constant plane could only have \(C=0\). This argument also handles coordinates constant along the plane: four nonconstant forms are already necessary to support the two independent directions.

Hence each supplied **actual** plane carries \(O_f(n)\) private rows at fixed \(C\) (a nonzero polynomial of degree at most three on the two free raw slots in a plane coordinate chart, and each free raw slot has at most \(n\) true values). A union of \(J\) such planes carries \(O_f(nJ)\), and a bounded-weight marked signed matrix whose two endpoints are restricted to those rows has \(S^\ell\) at most \(\mathcal L nJ\) for \(\ell\ge2\) by the Hilbert–Schmidt bound. Thus a fully plane-carried signed signal with \(J\ll M/(\mathcal L n\sqrt K)\) by a power is excluded. Conversely, neither \(\sum_i t_i=0\) nor the original first-active digit at each edge places the corresponding raw rows in such planes. If a separate same-\(C\) carrier furnishes two independent raw affine forecasts for an intermediate row **modulo one actual incident prime**, §2 makes its physical completion bounded, regardless of bad rectangle multipliers or approximants; (2) does the same for the specified two signed moments. A forecast in the scalar score \(G\) or one raw equality at each of different primes is not that input. The present note does not derive the requisite forecasts from the original circulation, does not identify the same physical measure with a uniformly sampled multiplier, and does not give the unrestricted signed upper.

The [immutable exact regression](https://github.com/Su-long-ai/math/blob/8c78510194460db7c8945b9720b34c0e02ef60a4/experiments/support_same_c_signed_moment_and_affine_plane.js) checks 96,048 actual signed raw-moment tuples, the zero-\(L\) and degenerate norm tests, and 46,149 finite-field affine graphs across pure and nonpure cases. Its split-prime \(p=13\) example \((x,y,u,v)=(1,2,4,7)\) has \(G=6,R=7\) modulo 13; \(uy-vx\) is nonzero but its cubic-root-of-unity quadratic test is \(169\), and the signed raw coordinates are private. Thus keeping only the two rational determinant menus would omit a genuine native split alias.


## 4. A genuinely unconditional raw translation bound in an already native bin

There is a stronger difference estimate without supplying any affine-plane labels. Stay on the same raw-clean old \(p\), fixed exact \(C\), and fixed upper score \(G\bmod p\), with both native chord scores nonzero, hence absolutely irreducible as shown in §2. For any **nonzero** raw translation \(\delta=(\delta_x,\delta_y,\delta_u,\delta_v)\in\mathbb F_p^4\), there are at most \(\mathcal L\) ordered actual pairs \(E,E'\) in this bin with \(E'-E=\delta\) in the four raw coordinates. This bound does not need the pure affine-plane peel or any further mark deletion.

Indeed for the upper chord the two members satisfy its degree-three irreducible equation of score \(G\), and subtraction gives
\[
 f(x+\delta_x)-f(x)-f(y+\delta_y)+f(y)=0\bmod p .
\]
Its degree-two part is \(3\delta_x x^2-3\delta_y y^2\), genuinely nonzero if the upper part of \(\delta\) is nonzero; hence there are at most six modular starting pairs by irreducibility and Bézout. The lower chord gives the identical statement when its translation is nonzero. If both translations are nonzero there are at most 36 modular starting rows, each reading at most one actual pair by raw injection. If one is zero, the other has at most six physical starting chords, so knows its **exact ordinary** score. The already equal exact \(C\) then pins the exact score of the untranslated chord, with at most \(\mathcal L\) physical lifts; this last step really needs exact \(C\), not \(C\bmod p\). The entire zero translation off the diagonal is impossible by actual root injection.

Consequently for arbitrary complex vertex weights \(w_E\) on this actual bin,
\[
 \mathbb E_{\xi\in\mathbb F_p^4}
   \left|\sum_E w_E e_p(\xi\cdot E)\right|^4
 \ \ll\mathcal L\Big(\sum_E|w_E|^2\Big)^2 .
\]
This follows by grouping ordered terms into raw translations; use Cauchy in each bounded nonzero fibre and the displayed usual diagonal for zero. It still holds if one includes the actual first-active unary phase in \(w_E\) on a compatible single-bin valuation class. More generally any static coupled edge weights \(W_{E,F}\), **including** the actual old sign, first-active phase and original exact-lag shell, satisfy
\[
 \mathbb E_\xi
   \left|\sum_{E\ne F} W_{E,F} e_p(\xi\cdot(E-F))\right|^2
 \ \ll\mathcal L\sum_{E\ne F}|W_{E,F}|^2 .
\]
This last identity is a raw-difference Haar upper on exactly the retained physical pairs, valid even with late masks fixed before the Haar average. It is not an upper at \(\xi=0\), and is not the Haar average of the old scalar \(t/p^e\). Many different raw translation values can still have one scalar first-active digit; the missing step is to price that coarsening on the genuine stock.

The [expanded immutable test](https://github.com/Su-long-ai/math/blob/3fea1da1266661cfaaee6c23d6388abaed7cfb93/experiments/support_same_c_signed_moment_and_affine_plane.js) keeps the nonzero singular scores in the modular plane checks and separately enumerates the two-active raw translations. A zero-side shift uses the proof's exact ordinary (C) readback rather than the complete finite-field experiment.
