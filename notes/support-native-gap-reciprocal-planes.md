# Native gap-coefficient and reciprocal-plane forecasts on the real source

Use the same actual native \(p\mid t\) source as [the three-reference receiver](./support-native-two-horizontal-increments.md). On its separated chart the literal horizontal word is
\[
 H(E,F)=(g-G)a(E,F),\qquad
 a(E,F)=\frac{rs-JK}{(r-J)(s-K)}.
\]
As in that result, the target may be the single fixed honest transpose, the four gaps are nonzero, \(g-G\ne0\), and only use \(H\ne0\) edges. The true absolute masses of raw residues on both conditional shores are at most \(\epsilon\ll p^{-1-\sigma}\) after the genuine native trim. In particular a fixed gap pair on either shore has mass at most \(\tau=4p\epsilon\) by its two actual quadratic head equations. The results below are on this same measure, not a diffuse completion; none supplies an above-birthday lower.

## 1. Arbitrary forecasts of the nonzero gap coefficient

After any complete actual target \(F\), prescribe a menu of at most \(L\) nonzero residues of \(a(E,F)\). The normalized mass hitting this menu is \(O((1+L)\sqrt{\tau})\). The statement also holds with the roles reversed.

For the proof, view the source variables as \((J,K)\). Since \(a(E,F)=-a(F,E)\), a given value of \(b=-a(E,F)\) is the curve
\[
 \Gamma_{r,s,c}:\quad
        (1-c)JK+c sJ+c rK-(1+c)rs=0,\qquad c\ne0.              \tag{1}
\]
It is irreducible of bidegree \((1,1)\), with determinant \(-rs\ne0\). Two distinct gap pairs \((r,s),(r',s')\) produce the same curve at labels \(c,d\ne0\) only if \(d=-c\), \(c\ne\pm1\), and
\[
                   (r',s')=\frac{c+1}{c-1}(r,s).              \tag{2}
\]
Indeed the nonzero linear coefficients force \((r',s')=\lambda(r,s)\) and the proportionality scalar \(d\lambda/c\). Comparing the product and constant coefficients and multiplying gives \(d^2=c^2\). The \(d=c\) case forces \(\lambda=1\), including \(c=1\) by using the nonzero constant coefficient. If \(d=-c\), the same equations give (2) and prohibit \(c=\pm1\). Thus for each target and each stored nonzero label there is at most one exceptional distinct partner gap pair. The omitted zero label instead allows many targets with the same gap product; it is not free.

Now Cauchy through two independent true targets. Pairs with the same target gaps or one of the at most \(L\) predicted partner gaps cost \(O((1+L)\tau)\). Otherwise their two menus define \(O(L^2)\) bounded intersection sets of at most two source gap pairs, each of mass \(\le\tau\). Take the square root. For example, define every target's heavy nonzero \(a\)-values at threshold \(p^{-\sigma/4}\) in its true source marginal. They make an allowable short menu. One may remove the corresponding edges at \(O(p^{-\sigma/4})\) original relative mass, before a new birthday co-binning, giving actual conditional atom control on remaining gap coefficients. This is not deletion after a rare matched event.

## 2. The two exceptional affine planes may not carry original mass

For arbitrary coefficients \(A(F),B(F)\) after knowing the entire actual target, the event
\[
                   H(E,F)=A(F)/J+B(F)K,\quad H(E,F)\ne0        \tag{3}
\]
has normalized mass \(O(\sqrt{p\epsilon})\). Equally for \(A(F)/K+B(F)J\), by swapping both genuine chord roles. In particular the coefficients need not come from a fixed polynomial chart.

For one \(F\), solve (3) as the source surface
\[
        G=g-\frac{(A/J+BK)(r-J)(s-K)}{P-JK},\qquad P=rs .
\]
The rational right sides for two targets cannot be identical unless their full \((r,s,g)\) triples coincide, as follows. A pole at \(JK=P\) cancels exactly when \(A+BP=0\). For distinct products, both poles would have to cancel. In the canceled case the right side is
\[
              g+B(K-s-rK/J+P/J).
\]
Here \(B\ne0\) because a zero forecast gives no nonzero \(H\). Comparing the coefficients of \(K,K/J,1/J,1\) gives equality of the full targets. For equal products, if exactly one of the poles cancels the right sides differ. If neither cancels, its leading residue in the coordinate \(JK-P\), restricted to \(K=P/J\), is
\[
            -s(A+BP)(J-r)^2/J^2.
\]
Matching residues forces \(r=r'\) and then \(s=s'\). The difference of the two recipes now has canceled pole, so the same coefficient comparison gives equal \(g,A,B\). The all-canceled case was already proved.

Thus two different true target triples leave a nonzero plane curve in \(J,K\), and the source score is determined. There are \(O(p)\) possible source raw residue rows, including any components of lower dimension. Equal target triples cost at most \(4\epsilon\) for the independent second target at its first target's state. Cauchy in the actual source gives the bound claimed.

## 3. Two true orientations suffice for the boundary-plane analysis

For the two genuinely distinct source gap presentations \(E_1=(x,y;u,v)\) and \(E_2=(x,u;y,v)\), write their gaps as \((J_1,K_1),(J_2,K_2)\). They have the same ordinary signed defect \(b=J_1-K_1=J_2-K_2\). In either chart consider both transformed planes \((1/J_i,K_i)\) and \((1/K_i,J_i)\). The following is a useful native rigidity fact:

> One prescribed affine line in one transformed plane of recut 1 and one prescribed affine line in one transformed plane of recut 2 contain only \(O(p)\) original raw residue rows at the fixed level.

For each \(b\), a line in the first type either fixes \(J_i\) or gives \(K_i=A+B/J_i\), so \(J_i\) solves a monic quadratic after substituting \(K_i=J_i-b\). The second type is symmetric. Thus both gap pairs have a bounded number of joint choices per \(b\), and together determine the original quartet up to common raw translate. The true signed cubic level as a function of that translate has leading quadratic coefficient \(3b\). When \(b\ne0\), at most two translates; when \(b=0\), at most the \(p\) translates for each of the boundedly many gap combinations. This proves the true raw \(O(p)\) bound, not a gap-only count.

At threshold \(p^{-\zeta}\), \(\zeta<\sigma/10\), each transformed plane has \(O(p^{2\zeta})\) heavy lines: sample two independent gap pairs, subtract the diagonal using the true pair atom \(\tau\), and use uniqueness of the line through distinct points. Thus the mass of actual rows lying on heavy lines in **both** recuts is \(O(p^{4\zeta-\sigma})\), by the stated raw rigidity. Except for this small mass, each row has one actual orientation where neither transformed-plane point lies on a heavy line. Divide the real rows into two such sectors and choose one substantial sector. The same nonnegative physical row submeasure can be used on both shores. In sector 1 use the original source and transposed target; in sector 2 use the transposed source and original target. The word is symmetric and the same genuine head/tail separation therefore still applies. This may switch the tested orientation after \((p,t)\) and before measuring the circuit; it is not a transfer on a fixed already binned four-curl.

Within the chosen source sector any line in either transformed gap plane has mass \(O(p^{-\zeta})\). For three independent actual source rows, the two transformed gap triples are noncollinear except for \(O(p^{-\zeta})\) mass by freezing the first two distinct gap states. The same cap handles equal products for the first pair, since \(JK=\text{constant}\) is a line in either transformed gap plane.

## 4. Coset refinement of the three-source curve receiver

Let two incoming differences \(h_1,h_2\) be prescribed after fixing the three sources, \(h_1\ne0\). Their actual target locus is the bounded curve union in the linked three-source theorem. The only possible positive-dimensional components on which the absolute \(H_0=b_0\) is constant have \(H_i=b_i\) for \(b_i=b_0-h_i\). All displayed \(b_i\) are nonzero on our edge mask.

On such a component the target score \(g\) cannot be constant. Otherwise the three distinct source gap pairs give three prescribed nonzero levels \(a_i=b_i/(g-G_i)\), and their three \((1,1)\) curves would have to coincide; §1 allows any one curve to be shared by at most two distinct pairs. For variable \(g\), take a point \(g=\infty\) on the normalized projective gap-and-score curve. As \(g\to\infty\), \(a_i=b_i/(g-G_i)\to0\). If two source products differ, the only common points of the limit three \((1,1)\) equations in the projective gap product are \((r,s)=(0,\infty),(\infty,0)\). At the first write \(z=1/g\), \(u=r\), \(v=1/s\). The two equations with distinct products have a nonsingular linearization in \(u,v\) because their rows \((-1/J_i,K_i)\) have determinant \(\pm (P_i-P_j)/(J_iJ_j)\ne0\). Thus \(u=\alpha z+O(z^2)\), \(v=\beta z+O(z^2)\) by formal implicit solution (also after any ramified base extension), and
\[
                 b_i=-\alpha/J_i+\beta K_i\quad\text{for all }i .
\]
The other infinity branch gives \(b_i=-\alpha'/K_i+\beta'J_i\). If the two transformed triples are noncollinear, neither of these two planes contains the direction \((1,1,1)\), so each meets the \(b_i=b_0-h_i\) forecast line at most once. This proves at most two exceptional absolute \(b_0\)'s, even when the corresponding curve has higher genus.

These exceptional planes can be removed on the original **unconditioned** four-vertex law at power-small cost: freeze the first two sources with different products and, for the complete target \(F\), solve the two linear equations from their two actual \(H\)'s to specify the plane coefficients in (3). The third source's alleged plane membership is now just (3). Use both orientations of §2 and the cap of §3. On the remaining components, \(u_1=H_0/(H_0-h_1)\) is a nonconstant bounded-degree rational map of a curve. Giving its actual power coset of index \(\ell\mid p-1\) leaves \(O(p/\ell)\) possible raw target residues (finite fibres and \((p-1)/\ell\) permitted values). Thus that **predicted** double increment and high-index relative coset have actual conditional cost \(O(p^{-\sigma}/\ell)\) off the displayed, separately paid exceptions. The rare condition may not be imposed first and then have the unconditioned exception removal subtracted from it. This is a receiver, with the original raw vertices and weights, not a claim that the scalar excess supplies those predictions or a contradiction.

[Regression](../experiments/check_support_native_gap_reciprocal_planes.js) checks physical two-recut line supports, exact shared \((1,1)\) curves, and the reciprocal formula and all allowed cancellation cases on several genuinely native fields.
