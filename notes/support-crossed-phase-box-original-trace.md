# A two-coordinate inverse on actual crossed-phase boxes

**A target-scale deletion in the original two-colour off-diagonal trace (OT), not an OT upper.** A complete true first native block of fixed exact level can choose an arbitrary box or list of crossed phase pairs on either crossed sign. The budget is the number of phase **points**, not its square root, and each chosen point costs only boundedly many residue chords. A box may depend on all four true first roots, \(p,t/p\), and the input, but cannot read the switched \(q\) unless the stated budget is for the **union** over its \(q\)'s.

Use the original physical chords \(a=(x,y),b=(X,Y),c=(u,v),d=(U,V)\) with exact scores denoted by the same letters. Assume
\[
a-b=c-d=t\ne0,\quad p\mid t,\quad q\mid a-c,\quad p\nmid a-c,\quad q\nmid t
\]
and all the usual nonzero score/gap denominators. The OT marks are from their true nonzero axes; no extra label is freely assigned. On the whole admissible \(p\)-source assume raw reduction is injective, as for the globally score-clean near-large p trim; bounded true residue multiplicity \(B\) is also allowed, losing \(B^2\). No \(M/p\) bound is needed. Let the cubic coefficients be \(A,B_2,C,D\), with \(p>3\), \(A\ne0\bmod p\). Write \(Q(w,z)=A(w^2+wz+z^2)+B_2(w+z)+C\). The anchor condition \(P'(x)\ne0\bmod p\) is part of the original good slice (or one may require it for each of the indicated orientations).

## 1. All fibres of the crossed flag have size at most six

On \(R_+=(x,y,u,v)\), set \(j=x-y\), \(q_0=Q(x,y)\), both units. The normalized B09 ratios are exactly
\[
 \lambda=\frac{Q(u,v)}{q_0}-\frac{u-v}{j},\qquad
 \mu=\frac{Q(v,y)}{Q(u,x)}-\frac{v-y}{u-x}.
\]
In particular the varying score \(c=(u-v)Q(u,v)\) has **cancelled** from the first expression. This is a statement about the crossed **nonzero** modular defect, not a use of the native zero-residue formulas. Fix the known chord \((x,y)\) and arbitrary \((L,H)\in\mathbb F_p^2\). The equation \(\lambda=L\) is a projective conic, whose leading form is \(u^2+uv+v^2\) up to a unit. It meets infinity at \([\zeta:1:0],[\zeta^2:1:0]\), with \(\zeta\) a primitive cube root in the algebraic closure. At both points the homogenized rational function \(\mu\) is defined; its values are \(\zeta-\zeta^2,\zeta^2-\zeta\), which differ in characteristic \(>3\). If the conic is smooth, the degree-at-most-three polynomial
\[
 (u-x)Q(v,y)-\{H(u-x)+v-y\}Q(u,x)=0
 \tag{1}
\]
cannot vanish on the whole conic. Bézout bounds the requested fibre by six, allowing all further open-domain restrictions.

There is a unique potentially singular fibre, since the affine Hessian in \(u,v\) has determinant a unit (\(3A^2/q_0^2\)); there is no singularity at the two simple infinity intersections. In that fibre the conic is two distinct lines, with slopes \(u/v=\zeta\) or \(\zeta^2\). Consider either, writing it as
\[
 u-x=\zeta(v-y)+L_0.
\]
If (1) vanished identically on this line, its infinity value would force \(H=\zeta-\zeta^2\). Substituting \(u=x\) into (1) gives \(L_0 P'(x)/\zeta=0\), so \(L_0=0\). Then (1) forces
\[
 Q(y+w,y)=\zeta Q(x+\zeta w,x)\text{ identically in }w.
\]
Depress the cubic by \(x_0=x+B_2/(3A)\), \(y_0=y+B_2/(3A)\) and put \(C_0=C-B_2^2/(3A)\). Comparing coefficients of \(w\) gives \(y_0=\zeta^2 x_0\); comparing constants gives \(C_0=\zeta C_0\). So \(C_0=0\) and \(x_0^3=y_0^3\), contradicting the nonzero known score \(P(x)-P(y)\). Neither component is shared. Bézout again gives six. This includes the split prime and the pure-cubic case, and does not declare singular flags negligible by assumption.

## 2. The same inverse in the original unreversed \(R_-\) convention

Now the known chord is **second** on \(R_-=(u,v,x,y)\). Swapping chords would change the normalization of \(\lambda\) by a *varying* score ratio, so it would not justify an inference from the predicted **unreversed** flag. Write the unreversed ratios instead:
\[
        \lambda=\frac{q_0}{Q(u,v)}-\frac{j}{u-v},\qquad
        \mu=\frac{Q(v,y)}{Q(u,x)}-\frac{v-y}{u-x}.
\]
The gcds of the denominators are not used. On the good domain the equation \(\lambda=L\) is
\[
        (L s+j)Q(u,v)=q_0 s,\qquad s=u-v .
\]
For \(L=0\), this is a conic with the same leading form as before. The two infinity values and the proof at its potentially two line components are unchanged, so there are at most six flag preimages. For \(L\ne0\), put \(m=u+v+2B_2/(3A)\), so \(Q=A(s^2+3m^2)/4+C_0\). After division the quadratic relation for \(m\) is
\[
          m^2=\frac{4q_0 s}{3A(Ls+j)}-\frac{s^2}{3}-\frac{4C_0}{3A}.
\]
The right side has a simple pole at \(s=-j/L\) and hence is not a square over \(\overline{\mathbb F}_p(s)\). Clearing \(Ls+j\) adds no vertical component: at its root the term \(q_0 s\) remains nonzero. Therefore the polynomial of degree three is absolutely irreducible (its primitive quadratic in \(m\) is irreducible over the fraction field). Its projective closure contains both \([\zeta:1:0]\) and \([\zeta^2:1:0]\), where the two distinct \(\mu\) values remain defined, so it shares no component with (1). Bézout now gives at most nine. Thus a predicted flag in **either original crossed sign convention** has only boundedly many residue chords, with no unknowable reversal factor.

## 3. Return to the original OT with its four denominators

Fix all four actual endpoints of \((a,b)\). The exact nonzero \(t\) determines subpower-many permitted \(p\)'s. For each, let \(\mathcal B_{a,b,p}\subseteq\mathbb F_p^2\) be any set of at most \(J\) permitted points in the above \((\lambda,\mu)\) flag (a rectangular box of cardinalities \(J_1,J_2\) uses \(J=J_1J_2\)). For each point there are at most nine residue chords \(c\) (or \(d\) for \(R_-\)), and at most \(9 B^2\) true chords on a residue-multiplicity-\(B\) source. The exact score \(d=c-t\ne0\) (or \(c=d+t\ne0\)), not its residue, leaves only divisor-many physical lifts of the other chord. The true switched difference \(a-c\ne0\) attaches only divisor-many \(q\)'s. Thus the count is
\[
                   \ll_P n^{4+o(1)} B^2J .
\]
In the original two-axis trace sum before the external \(n^{-4}\), the four original pads \(H_{p,a},H_{p,c},H_{q,a},H_{q,b}\) give the bound
\[
          (P_0 Q_0)^2\, n^{-4+o(1)} B^2J
\]
if the scales are \(p\asymp P_0,\ q\asymp Q_0\). This uses precisely two reciprocal floors from each old axis, never a crossed denominator. Any signed coefficients dominated in modulus by the original atom weight obey the same upper. On the original excessive supply at scale \(T\ge n^{5+\delta}\), boxes can be deleted for \(B^2J\le n^{1+\delta-\xi}\), with any fixed slack \(\xi>0\).

In particular, an unrestricted menu of \(n^{1+\delta-\xi}\) **joint points per first physical block and native p** captures only a power-small fraction of an excessive OT, even when chosen after seeing the entire repertoire of possible second blocks. The same applies if a collection of little boxes has total point budget of this size. This does not force both projections separately to have \(n^{1+\delta-\xi}\) different values, nor does a small numeric range modulo one prime constrain the flag at a different prime. A q-dependent list of \(J\) for **each** q is not the same statement, since q is attached only after c has been recovered.

## 4. Distinct from native partial scores, graph sections, and same-prime replay

* [The native partial-score forecast](support-native-partial-second-block-forecast.md) handles a scalar residue menu including composite native divisors, by a mixed eighth moment. One phase point here determines an unseen binary physical chord up to nine, after both ratios are used together. A whole set of pair phase points becomes a same-size menu for every individual endpoint, but the direct true completion avoids an extra Cauchy loss and pays \(n^{1+\delta-\xi}\) points at injective p.
* [The graph-section cutoff](support-modular-graph-section-deletion.md) excludes whole formal one-sheet identities on a marked triple surface, while [the two-sheet modular example](support-marked-modular-two-sheet-conics.md) gives tautological conics at almost all good native triples. The latter is not a counterexample to this two-coordinate inverse: the conic \(\lambda=L\) can contain many true modular points, but its two distinct infinity values ensure that fixing \(\mu\) as well gives finite fibres. Merely having a conic predicts neither phase.
* Making \(p=q\) in OT would force both independent axes divisible by the same mark, already an excluded primitive-axes sector; it is not a proof on the surviving \(p\ne q\) bank. The \(\delta=0\) native matching example in B09 is also not a crossed nonzero phase-point family of large size for one fixed physical anchor. Its many anchors explain why one must retain that conditioning in the count.

This does **not** show that the broad joint flag distribution on the surviving excessive OT changes the signs, lowers the reciprocal row factors, or forces any of the rows to fail the original OT hypotheses. Broadness supplies no such implication in the counting argument. One must obtain a further theorem on weighted endpoint energies or on genuine arithmetic joint flag distribution, not add another formal replay condition.

[Exact finite regression](../experiments/check_support_crossed_phase_box.py) checks 500,850 residue pairs across five small primes and four cubics, including 51,554 singular-fibre tests, both phase conventions and maxima six forward and seven unreversed (out of the proved bounds six and nine). It also checks one exact, genuine distinct-axis eight-root rectangle.
