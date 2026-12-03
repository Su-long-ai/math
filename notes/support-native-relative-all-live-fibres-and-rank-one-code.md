# Complete clean relative fibres and the rank-one native code

Status: the clean relative one-port map is quasi-finite on all live fibres under the stated native masks; and all rank-one affine-score flat codes in the inert native field exclude bounded common curve lifts of enough fixed actual shifts. These are arithmetic/geometric cuts on the specified carrier, not a proof of the scalar moment.

Use the same \(P(X)=X^3+\kappa X\), \(Q(z,w)\), \(G(c)\), \(M_c,L_c,H_u\) and actual formulas as in [the companion note §1](support-native-joint-multicube-companion-splitting-fields.md#1-generic-finiteness-for-every-such-source-pair). Write the two genuine source chords \(c_0=(u_0,v_0),c_1=(u_1,v_1)\) with distinct physical signed roots, gaps \(j,k\ne0\), and unit source cofactors \(Q_0,Q_1\). Require transformed signed raw and actual score masks, and \(P'(u_i),P'(v_i)\ne0\). The latter is just a fixed unary bad residue: remove its finitely many exact roots and each actual remaining root loses only divisor-many \(q\)'s in the original bank. In the \(q\)-inert case \(q\equiv2\bmod3\) used below, \(u^2+uv+v^2=0\) has no nonzero rational pair. If desired, for the clean relative-fibre statement alone at other primes add the original transformed signed **pure-cube** score partition to the initial native masks, which likewise excludes this source conic by \(u^3=v^3\). This additional fixed mask has the same subpower bank cost as the transformed-raw partition; it is not imposed after choosing a rich book.

## 1. Equal source gaps

For \(j=k\), the relative additive coordinate fixes the live gap \(r\ne0,j\) uniquely if it has solutions, since \(G(c_0)\ne G(c_1)\) by the signed raw mask. Suppose the multiplicative ratio is constant along that target line. The formula \(\theta_c=L_c H_u/(jQ_c M_c)\), together with coprimality \(H_{u_0},H_{u_1}\), implies
\[
 H_{u_0}\mid L_{c_1}M_{c_0},\qquad
 H_{u_1}\mid L_{c_0}M_{c_1}.
\]
At \(z=u_0\), \(M_{c_0}=(r-j)P'(u_0)\ne0\), so \(L_{c_1}\) has root \(u_0\). Its two roots counting multiplicity are \(u_0,r-u_0\), since its quadratic coefficient is nonzero and its root sum is \(r\). If \(Q(z,u_0)\) completely divides \(M_{c_0}\), the explicit formula for \(M\) then makes it divide \(Q(z-r,v_0)\), because \(Q(u_0,u_0)=P'(u_0)\ne0\). Comparing these two monic quadratics gives \(r=-j/2\) and \(u_0+v_0=0\), forbidden. Hence a root of \(Q(z,u_0)\) must instead be \(r-u_0\); by the quadratic root sum its other root is \(-r\), including multiplicities. Symmetrically \(Q(-r,u_1)=Q(-r,u_0)=0\), giving \(r=u_0+u_1\) since the \(u_i\)'s are distinct. But \(L_{c_1}(u_0)=L_{c_0}(u_1)=0\) imply \((j+r)(u_0+u_1)=2jr\) by subtracting their formulas. Thus \(r(r-j)=0\), impossible on the live chart.

## 2. Distinct source gaps

Put \(a=\zeta(c_0,d)-\zeta(c_1,d)\), \(C=P(z)-P(w)\), \(r=z-w\), \(m=(z+w)/2\). For \(j\ne k\), a fixed additive label gives
\[
 C(r)=\frac{G(c_0)(k-r)-G(c_1)(j-r)-a(j-r)(k-r)/r}{k-j}.
\]
In particular \(C/r=B+A/r+C_*/r^2\), where
\[
 A=\frac{jk(Q_0-Q_1)+a(j+k)}{k-j},\qquad
 C_*=-\frac{ajk}{k-j}.
\]
The target curve is the double cover
\[
 (rm)^2=-r^4/12+\frac{B-\kappa}{3}r^2+\frac A3 r+\frac{C_*}{3}.
 \tag{1}
\]
Every live component dominates the \(r\)-line (for fixed \(r\) the displayed midpoint equation is finite). At infinity \(z,w\asymp r\), \(w/z\to\omega\), a primitive cube root of unity, and the relative \(\theta\) ratio tends to \(k/j\). If \(a\ne0\), or if \(a=0\) and \(Q_0\ne Q_1\), \(m\) has a pole at \(r=0\) on every component above it (order one or one-half). There \(z/w\to1\), \(\lambda_c\sim3z^2/Q_c\) and \(\mu_c\sim-2j_c/z\); the relative ratio therefore tends to \(kQ_1/(jQ_0)\). Constancy forces \(Q_0=Q_1\).

If \(a\ne0\) and (1) is irreducible, both infinities lie on the component, one for \(\omega\) and one for \(\omega^{-1}\). For clarity, the coefficient of \(1/r\) in the relative ratio after dividing by \(k/j\) is
\[
 -B\,(j/Q_0-k/Q_1)
 -\omega^2(u_1-u_0)+\omega(v_1-v_0).
 \tag{2}
\]
Indeed \(\lambda_c=-(r/j_c)(1-j_c B/(rQ_c)+O(r^{-2}))\), and with \(z/r\to(1-\omega)^{-1}\) the \(\mu_c\) expansion is
\[
 \mu_c=\omega^2-\omega+
        \frac{(1-\omega)(u-\omega^2v)}r+O(r^{-2}).
\]
Constancy makes (2) zero at both infinities, forcing the source midpoint sums equal. With \(Q_0=Q_1\), equal midpoint sums force the two gaps equal up to sign, so the two source chords coincide or are reversed. Those are forbidden. If (1) is reducible and \(a\ne0\), its quartic is a square of a quadratic with zero linear term (its cubic coefficient vanishes), so \(A=0\). As \(Q_0=Q_1\), this forces \(k=-j\). Equal cofactors then give equal midpoint squares, and the source chords again coincide up to signed reflection/reversal, forbidden.

It remains \(a=0,\ Q_0=Q_1=Q_*\). Then \(C/r=Q_*\), and the target curve is the conic \(Q(z,w)=Q_*\). It is geometrically irreducible under the stated masks. On this conic at its own source point \((z,w)=(u,v)\), \(\lambda_c\) vanishes; \(\mu_c\) tends to a nonzero value unless
\[
 2u^2-uv+2v^2+\kappa=0.
\]
To check this, write \(Z=z-u,\ W=w-v\); the tangent gives \(W/Z=-(2u+v)/(u+2v)\). The finite limit in the nonvertical case has numerator \(3(u+v)(2u^2-uv+2v^2+\kappa)\), with nonzero \(P'(u)\). For a vertical tangent \(W/Z\) has a pole, which also makes \(\theta_c\) vanish. The exceptional quadratic cannot hold at both source points: together with their common \(Q_*\), it fixes \(uv\) and \((u+v)^2\), hence the unordered pair of roots up to sign. Thus \(\theta_c\) vanishes at at least one of its own actual source points. The other \(\theta\) cannot vanish there: its \(\lambda\) is nonzero since the gaps differ, and its \(\mu\) is finite by coprimality of the two source score polynomials \(H_u\). The relative multiplicative ratio cannot be constant.

This proves no full curve in any live fixed pair-label fibre. Fixed polynomial degree and Bézout give a uniform bounded total active fibre. On a fixed physical book, the chosen active roots and a prescribed column score can recover the actual companions by the original score dictionary. For the constant-full-label flat alternative, if a separate physical absolute-label fibre theorem is being used, that theorem must still be stated at its own full-record arity: quasi-finiteness of the two active coordinates alone does not fix the column score. In the root-private book here, however, a fixed active root pair can occur at at most one leaf because those active roots are literally part of that leaf. Thus the constant-full-label rank-one alternative cannot carry a near-full root-private sample.

## 3. The remaining rank-one flat line, and no rational affine score section

Suppose the genuine joint code lies on the rank-one line \(\zeta=\alpha S+\beta,\ \nu=\nu_0\) with \(\alpha\ne0\); the score means its reduction at the original \(q\). Then the complete modular root configurations for this label line lie on a fixed bounded-degree algebraic curve union. In fact the active \(\nu\)-equation cuts a curve in the two active variables, the affine \(\zeta\)-equation determines \(S\), and both companion equations are finite cubic covers. On this curve union the score is the original degree-bounded rational map \(S\). Components not defined over \(\mathbf F_q\) carry only boundedly many \(\mathbf F_q\)-points, by their intersections with distinct Galois conjugates. Constant-score components likewise furnish at most boundedly many genuine columns by the original column injection.

For the other components, the degree of the score map is at least two on an inert native prime. Otherwise a component defined over \(\mathbf F_q\) with \(S\) of degree one gives an affine rational point on \(P(x)+P(y)=S\) over \(\mathbf F_q(S)\). For the pure case there is no such point even over \(\overline{\mathbf F}_q(S)\): adjoining \(S^{1/3}\) makes the cubic curve constant over a rational function field, so a point is constant on the Fermat curve. The cubic descent fixes only its infinity points.

For the nonpure case at \(q\equiv2\bmod3\), use the Weierstrass equation
\[
 y^2=x^3-48\kappa^2x-(128\kappa^3+432S^2).
\]
The elliptic surface is rational (its original affine equation eliminates \(S\)). Its geometric fibres are \(I_2\) at \(0\), \(I_1,I_1\) at the two other finite discriminant roots, and \(IV^*\) at infinity: under \(t=1/S,\ x=t^{-2}x',\ y=t^{-3}y'\), one has \(v_t(a_4)=4,\ v_t(a_6)=4,\ v_t(\Delta)=8\). Tate's algorithm, Shioda–Tate, and the local correction values can be read in [Schütt–Shioda](https://arxiv.org/abs/0907.0298). The geometric Picard number of the rational elliptic surface is 10, so its section rank is \(10-2-6-1=1\). Nonzero torsion is impossible: for a section different from the origin the geometric height is at least \(2-4/3-1/2=1/6>0\). Take \([1:-1:0]\) as the elliptic origin (its tangent meets the cubic there triply). The other two infinity points are inverses, since the three are collinear, and Frobenius interchanges those two when \(q\equiv2\bmod3\). They are nonzero, hence nontorsion. The resulting action on the geometric rank-one torsion-free group is \(-1\); there is no nonzero \(\mathbf F_q(S)\)-point, and in particular no affine section. Bad fixed cubic primes are excluded as before.

A degree at least two score map from any of the remaining normalized components has a finite branch value, for \(q\) larger than the fixed degree bound: otherwise it would be tamely ramified only at infinity, contrary to Riemann–Hurwitz. There are only boundedly many such components and branch values. If a fixed smooth bounded source curve with nonconstant score \(S_X\) lifts a record at literal score shift \(U\) on this **same line**, it maps to one of these components and the score composition is \(S_X+U\). A finite critical score of the target, translated by \(-U\), must therefore be a critical score of \(S_X\). This gives \(O(1)\) possible \(U\)'s for that source, with constants depending only on the degree/genus bounds. The many distinct singleton score shifts in the original joint cube therefore exclude any bounded-degree common curve lift on this one-dimensional flat branch as well, at inert native primes. No exact chart for the arbitrary finite subset is supplied by this deduction. Nonpure split native primes are not covered by the no-affine-section implication.
