# Reverse B04 port geometry and an actual absolute half-label ambiguity

This is a typing check and an additional **reverse** fibre for the original fixed-\((p,t_0)\) C02/C04/C08 carrier. It is not another proof of C04's edge-uniform estimate, and it does not close the edge-concentrated normalization gap.

- The B04 unit-return coefficient in the **CP44 source/target-gap recut** of the exact crossed port is \(1/3\) of C08's level-weighted voltage in literal root coordinates. It is *not* automatically the graph-path voltage from the CP21 ordering. The exact Fricke class is a function of one voltage and the two gaps, not the boundary-free two-port half-label.
- At fixed physical center root \(x\), fixed two target chords and prescribed \((Z,Q)\), all but a bounded target-to-target alignment menu have bounded reverse center multiplicity. The entire alignment menu in actual old weighted two-port walks costs \(M^{o(1)}K_t\), including in the genuine edge-concentrated hard range.
- There is a genuine same-\(t_0\), 16-private-root example with two independent centers and exactly the same two physical outer records and same absolute \((Z,Q)\), but differing exact voltage, Fricke squareclass, and leading-field class. Thus the previous exact Fricke/unit-branch cuts cannot be transferred by treating a half-label collision as exact geometric coherence.

The current comparisons used here are [C04 CP40](https://github.com/Su-long-ai/math/blob/53be4331/notes/c04-half-label-walk-matching-cover.md), [C08's boundary-free HBL ledger](https://github.com/Su-long-ai/math/blob/research/c08-closure-verifier/checkpoints/c08-boundary-free-half-label-four-neighbor-hbl.md), the [all-boundary one-port theorem](https://github.com/Su-long-ai/math/commit/e91f452845eddd222cbf1fd67476dda067c2861b) and the [genuine C02 port provenance](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-fixed-crossed-edge-two-port-provenance.md). For the distinct actual two-colour (\(S,L\)) cut see the [genuine-grid fields](support-b04-irreducible-genuine-grid-fields.md); that reslicing is not identified with the C08 fixed-\((p,t_0)\) half-walk law.

## 1. Exact dictionaries and the genuine reverse curve

Use normalized \(f(X)=X^3+\kappa X\), and \(R(u,v)=u^2+uv+v^2+\kappa\). One original center record is \(r=(x,x_2;y_1,y_2)\) at exact level \(t_0=f(x)+f(x_2)-f(y_1)-f(y_2)\). Its two original physical source ports are \(c_i=(x,y_i)\); a true selected target chord from an outer record at the same \(t_0\) is \(d=(a,v)\). Use \(j=x-y,\ q=a-v,\ G=f(x)-f(y),\ D=f(a)-f(v),\ h=j-q\). Here \(q\) denotes a directed **gap**, not a second prime. The crossed port's own exact level is \(t_e=G-D\), not \(t_0\); the complementary four slots in the same eight-root atom have exactly the same crossed level by the original equality.

The exact C08 level voltage and C07 quotient phase (the latter written in unscaled roots) are
\[
 W(c,d)=\frac{q(G-D)}{j-q},\qquad
 \theta(c,d)=
 \frac{(f(a)-f(x))\,[j^2R(a,v)-Gq]}
 {jG[(a-x)R(v,y)-(v-y)R(a,x)]}.
\]
The actual first-prime port voltage \(\zeta\) is \(W\bmod p\). The fixed C08 role convention used below is
\((Z,Q)=(\zeta_2-\zeta_1,\theta_2/\theta_1)\) for two ports of the same walk (with the original same base \(x\)). In the [CP44 source/target-gap recut](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-genuine-multilevel-voltage-projector-audit.md), the B04 order is \((D,C,A,B)=(v,a,x,y)\). In literal root coordinates its unit-output branch at infinity has coefficient \(t_e/[3(\alpha-1)]=W/3\), where \(\alpha=j/q\). By contrast, the [CP21 physical graph path](https://github.com/Su-long-ai/math/blob/research/c02-projected-fiber-energy/checkpoints/c02-multilevel-b04-voltage.md) for the C02 role switch uses order \((D,C,A,B)=(x,a,v,y)\), so the voltage for its **graph** edge from \(x\) to \(a\), after removing the same common normalization constant, is
\[
 W_{\rm graph}(c,d)=\frac{t_e(a-x)}{h}.
\]
Both orders have the same exact crossed scalar \(t_e\) and ordinary defect \(h\); their directed second gaps are different. In particular the CP44 chord-local shape coordinate cannot be inserted into a CP21 graph composition by a change of signs alone. The Fourier part of CP18/CP40 is unaffected when CP44 labels are used consistently throughout: the Cauchy and Plancherel partition there need only these deterministic physical labels, not equality with a different graph voltage. Any proposed transfer of **exact** CP21 graph holonomy to that partition must, however, justify this change of order.

Moreover the original Fricke label satisfies
\[
 C_\kappa=h(4t_e-h^3-4\kappa h)
          =h^2\left(4W/q-h^2-4\kappa\right).
\]
These are exact rational identities on the physical roots. Neither may be lifted from the single modular half-label without a further arithmetic argument. In particular, even if **both** target chords are fixed and their gaps are known, \(Z\) does not give the two separate \(W\)'s or the two \(h\)'s.

Fix one actual center root \(x\) and a true target chord \((a,v)\), and now vary the other source root \(y=x-j\). Work over the residue field at \(p>3\), on the unit chart where \(q\), \(a-x\), \(a+x-q=x+v\), and \(f(a)-f(x)\) are nonzero. Given an actual atom these are valid on the stated chart; in particular the \(x+v\) flag follows on a globally signed-score-clean or derivative-clean support. If a different retained source does not have this flag, the reverse pole-cancelled sector must be left separate. All standard quotient denominator/phase zeros also remain excluded.

Write \(g(j)=j^3-3xj^2+(3x^2+\kappa)j\). As a function of the varying source gap, the **reverse** voltage has pole divisor \(2[\infty]+[q]\), unlike the previously used forward \(3+1\) target-gap voltage. Indeed, with \(s=j-q\),
\[
 W=q\,s^2+3q(q-x)s+q(3q^2-6xq+3x^2+\kappa)+C/s,
 \qquad C=-3q^2(a-x)(a+x-q).
\]
The quotient phase, after cancelling one factor \(j\), has degree at most five as a rational function of \(j\), and vanishes at infinity to **exact** order 3:
\[
 \theta(j)=
 \frac{(f(a)-f(x))\,[jR(a,v)-qR(x,x-j)]}
 {jR(x,x-j)[(a-x)R(v,x-j)-(v-x+j)R(a,x)]}.
\]
The top numerator degree is 2 with coefficient \(-q(f(a)-f(x))\); the top denominator degree is 5 with coefficient \(a-x\). Cancellations preserve the order difference. This proves birationality of the reverse curve \(j\mapsto (W,\theta)\): a map degree \(>1\) would divide the degree 3 of \(W:\mathbf P^1\to\mathbf P^1\), and hence would make \(\theta\) rational in \(W\). Its order at infinity would then be a multiple of 2, not 3.

## 2. A reverse two-port bound, plus a payable exceptional menu

For two fixed target chords \(d_i=(a_i,v_i)\) and one fixed center root \(x\), asking for a prescribed absolute half-label is intersecting the second reverse curve with the translate of the first by \((Z,Q)\) in \(\mathbb G_a\times\mathbb G_m\). If they share a component, birationality makes the source parameters related by a fractional-linear map. The asymmetrical pole divisors force that map to be
\[
 j_2-q_2=\lambda(j_1-q_1),\qquad \lambda\ne0.
\]
Comparison of the quadratic and linear terms and the finite-pole residues in the two exact Laurent expressions gives
\[
 q_2\lambda^2=q_1,\qquad q_2-x=\lambda(q_1-x),\qquad C_2=\lambda C_1.
\]
Eliminating \(q_2\) gives either \(\lambda=1\) or
\[
 x\lambda^2=q_1(\lambda^2+\lambda+1).
\]
For fixed \((x,d_1)\) the latter is a nonzero degree-at-most-two polynomial because \(q_1\ne0\). For each permitted \(\lambda\), \(q_2\) is fixed, and the finite residue determines \(a_2\) up to two by a genuine quadratic with leading coefficient \(-3q_2^2\). Thus at most six target residues \(d_2=(a_2,a_2-q_2)\) can support any translated-curve exception, independently of the proposed \((Z,Q)\). The reverse degree is also at most six by symmetry. This is an upper menu: no claim every one of its options respects \(\theta\) or even the actual support.

Away from that menu the two curves have bounded affine plane degree (at most 8 from a single common denominator in the parameter), so Bézout gives at most 64 common geometric labels and at most \(9\cdot64\) pairs of physical gap residues for fixed \((x,d_1,d_2,Z,Q)\). On the original globally score-clean chart each actual \(y_i\) is then unique for a given residue; restoring the fourth genuine center slot from \(t_0\) costs at most the usual fixed-degree scalar fibre. Restoring any promoted outer record from its chosen chord uses its nonzero complementary binary score at the same actual \(t_0\), of divisor size. Do not apply this as a constant bound without the prescribed center root \(x\).

To price the exceptional menu in old positive weights, put \(m_r=1/N_{g(r)}\), \(w_{rs}=m_rm_s\), \(K_t=\sum_e w_e^2\), and let \(\mathcal P_t\) be the total actual retained two-port mass. For each fixed center record and each first covariance edge, at most \(M^{o(1)}\) second covariance edges lie in the exceptional reverse menu, by the six residues, actual injection, and the literal \(t_0\) provenance; and conversely. A matching cover on the two physical covariance-edge roles and \(w_{rs}w_{ru}\le (w_{rs}^2+w_{ru}^2)/2\) give
\[
 \mathcal P_{\rm reverse\ align}\ll M^{o(1)}K_t.
\]
No \(n^{-4}\) or original row factors are changed. On the C08 hard level with its actual already-proved walk supplier \(\mathcal P_t\gg D_t^2/(M^{o(1)}n^2)\), \(K_t\le D_t\), \(D_t\ge n^{2+2\delta-o(1)}\), this is \(n^{-2\delta+o(1)}\) of the existing positive walk mass. This payment is valid even if \(K_t/\mathcal P_t\) is above the edge-uniform threshold \(p^{-1+o(1)}\).

This is not a new summation of the cross-center collision. Before forgetting \(x,d_1,d_2\) it gives bounded reverse fibres; in \(S_{\rm half}\) the two center roots and the two outer states may be independent. It is not valid to sum the two bounded fibres over those choices as if any were shared or orthogonal.

## 3. Same original prime, original exact level, same targets: no exact-field descent

Take pure cubes, \(p=263\), and \(t_0=215397=819p\). Four actual original records (two positives; two negatives) are
\[
\begin{array}{c|c}
r&(77,89;17,98)\\
r'&(19,111;69,94)\\
s&(29,118;61,107)\\
u&(64,129;75,121).
\end{array}
\]
All 16 roots are distinct and all four exact signed levels equal \(t_0\). Their four original ordinary defects and the four original first chord colors \(f(x_1)-f(y_1)\bmod p\) are distinct. Cubic scores are injective at \(p\) on the actual set, derivative and sign-pair collisions are absent, and each live crossed gap, crossed score, voltage pole and quotient denominator is checked in the regression. Use the same two target chords \((29,61)\) and \((64,75)\) for both center rows. The original physical two-port roles are \(c_1=(x,y_1),c_2=(x,y_2)\). The four port labels in order are
\[
 (206,28),\quad(154,202)
 \qquad\hbox{and}\qquad
 (144,255),\quad(92,55),
\]
so both absolute half-labels are \((211,26)\bmod263\). This is an actual geometry fixture using the old original fixed prime, not a fabricated array of port labels.

The exact voltage differences \(W_2-W_1\) of the two walks are **different rational numbers**. Even the **modular graph** differences \(W_{{\rm graph},2}-W_{{\rm graph},1}\) are different, 136 and 99 mod 263. Thus no additive correction depending only on the ordered common graph boundary can convert the CP44 half voltage into the CP21 graph-path voltage; such a correction would be the same in these two walks. In particular the C08 equality is neither an exact equality in its own voltage nor a modular equality in the distinct graph voltage. The per-walk products of crossed \(C_\kappa\) have opposite Legendre signs at 17, and the per-walk products of the exact B04 leading discriminants have opposite signs at 5. These are certificates of different exact rational squareclasses, even if one were to supply a class on the two common outer states. In particular a proposed descent from \((p,t_0,\text{both outer states},Z,Q)\) to either exact field class is false on these physical unit charts. The fixture does not claim all auxiliary signed-extraction selectors select these records, nor a growing hard-weight counterexample.

There is also a simple reason that the reverse fibre bound, the C04 fixed-half-label matching cover, and fixed-state center codegree **alone** cannot prove any additional large factor in \(S_{\rm half}\). As an abstract regular model put \(L\) centers \(r\), each with two roles of \(L\) distinct outer states \(i,j\), all weights 1, and use additive port labels \(i+r,\ j+2r\) and multiplicative labels \(g^{i+r},g^{j+2r}\) for a primitive root \(g\bmod p\), with \(r,i,j\in[1,L]\) and \(10L<p\). Every fixed half-label forces one matching of port covariance edges; given both outer states and an absolute label it **uniquely** determines the center; yet the half-label is supported on \(O(L)\) words indexed by \(j-i+r\). Thus \(S_{\rm half}\gg\mathcal P_t^2/L\asymp K_t\mathcal P_t\), saturating the current bound. This model is not asserted to be a true cubic ensemble. To improve it in the real edge-concentrated branch one needs information tying the two label coordinates or their boundary occupations across independent centers; exact nonidentity and the individual forward/reverse fibre counts do not supply that information by themselves.

[Exact regression](../experiments/support_c08_independent_center_fricke_bridge.js) checks this example, the physical form of the C07 quotient, the reverse Laurent identities, and the abstract matching-model saturation.
