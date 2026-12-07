# High raw-diagonal weight forces two true moment modes on the original lag

**Unrestricted scalar eighth moment OPEN.** This extends the [one ordinary-defect equivalence](support-raw-ordinary-lag-equivalence.md) to two actual lower moments. It supplies a genuine two-frequency nonprincipal witness in a high-\(D\) branch, without asserting that their prime supports are disjoint, the two statistics algebraically independent, or a matching upper on the sparse original records.

For a literal top lag quartet \(P=(x,y;u,v)\), put
\[
 h(P)=x-y-u+v,\quad g(P)=x^2-y^2-u^2+v^2,\quad
 t(P)=f(x)-f(y)-f(u)+f(v).
\]
As usual \(w(P)\ge0\) is the same product of four actual root weights, and both copies are at the same exact nonzero lag if that restriction is imposed. Fix an odd squarefree \(Q\mid m\). Let \(R_t(H,G)\) be its true mass at \((h,g)\equiv(H,G)\bmod Q\), and let \(r_t\) be its total mass. Then 
\[
              D_{Q;m}\ \le\
       \sum_{t:\,m\mid t} R_t(0,0)^2
                   \ \le\ 4^{\omega(Q)} D_{Q;m}.            \tag{1}
\]
We use the original whole positive \(m\)-projector for the right inequality; the left and the Fourier lower below can also restrict to actual nonzero \(t\) on both sides.

## 1. Exact local pairing and the true whole product

If \(h=g=0\bmod p\), the positive pair \((x,v)\) and negative pair \((y,u)\) have the same sum and, since \(2\) is a unit, the same product. Their unordered roots over \(\mathbb F_p\) are the same, including all roots which happen to coincide. Thus exactly the union of the two genuine sign-preserving pairings is available: \(x=y,v=u\), or \(x=u,v=y\). No assertion of disjointness is needed. Matching automatically supplies the old \(p\mid t\), for any integer polynomial \(f\). The same raw pair equality gives both congruences; thus the lower in (1) on each exact \(t\) is immediate.

For the upper choose either true pairing at each \(p\) separately. For each of the \(2^{\omega(Q)}\) assignments, the exact quartic generating function on physical residues has magnitude at most \(H_Q(\beta)^2\), with \(H_Q\) from the [matching proof in the earlier equivalence](support-raw-ordinary-lag-equivalence.md#1-three-true-local-matchings-with-arbitrary-crt-assignment). The same proof applies: in the independent edge variables, each input residue coordinate is present exactly twice, even if the two real pairs change roles across the primes. No assumption of CRT-factorized root weights is used. The positive projection onto \(m\mid t\) gives squared norm at most \(D_{Q;m}\) for each assignment. Triangle in the true \(\ell^2\) lag norm proves the right inequality of (1).

For odd prime powers \(p^j\) the same implication to the two pairings holds on the regular local locus \(x\ne v\bmod p\) (or equivalently \(y\ne u\bmod p\)) when \(h=g=0\bmod p^j\). The two monic quadratic coefficients agree mod \(p^j\), and each simple root has its unique Hensel lift; no assumption \(p^j\mid t\) is needed for that local implication. It is false on the coincident locus: modulo \(p^2\), the unordered pairs \((A+p,A-p)\) and \((A,A)\) have the same sum and product but are different. We do not assert the unqualified whole prime-power upper in (1).

## 2. An actual mixed additive mode, with both conductors high

Write
\[
 B_t(s,r)=\sum_{P:t(P)=t}w(P)e_Q(sh(P)+rg(P)),\qquad
 \operatorname{cond}(s)=Q/\gcd(s,Q).
\]
For \(K\ge1\) put \(N_K=\sum_{d\mid Q,d\le K}\varphi(d)\). Orthogonality for the actual joint \(h=g=0\) stock gives
\[
 \frac1{Q^2}
   \sum_{\substack{s,r\bmod Q\\ \operatorname{cond}(s)>K,\ \operatorname{cond}(r)>K}}
   \sum_{t:m\mid t}|B_t(s,r)|^2
 \ge
 \left(\sqrt{D_{Q;m}}-\frac{2N_K}{Q}\sqrt{T_m}\right)_+^2.       \tag{2}
\]
Indeed \(R_t(0,0)=Q^{-2}\sum_{s,r} B_t(s,r)\); the union of the two low conductor sets has cardinal at most \(2QN_K\), and each of its terms in the real lag norm is bounded by \(\sqrt{T_m}\). For the rest use Cauchy with at most \(Q^2\) modes. The retained norm is exactly the positive scalar quadratic of the actual joint phase \(e_Q(s(h(P)-h(P'))+r(g(P)-g(P')))\) on the original weights; no component has been replaced by a nominal Fourier coordinate.

In particular \(D_{Q;m}\ge Q^{-2+\gamma}T_m\) for fixed \(\gamma>0\), and \(K=Q^{\gamma/3}\), supply one common mode with both coordinate conductors \(>K\) and actual positive quadratic \(\gg D_{Q;m}\), using the usual subpower divisor bound. At \(Q=p\) prime this gives \(s,r\) both nonzero. At larger CRT products the two conductors may overlap, and can be nonprincipal on different or overlapping sets of primes. Enforcing a particular disjoint splitting after taking this average is **not** justified. In particular nonprincipality is not a proof or premise of geometric independence of the two statistics under the actual source.

For exact integer labels, let \(R(t,h,g)\) be the original four-root histogram. Then
\[
              \sum_{t,h,g} R(t,h,g)^2
                \ll_{f,\epsilon} M^\epsilon(\sum_x w(x)^2)^4.
\]
This is the weighted \(s=4,k=3\) case of [Wooley, *Nested efficient congruencing*, Thm. 1.1](https://www.math.purdue.edu/~twooley/publ/2017nec.pdf): apply it to \((X,X^2,f(X))\), whose Wronskian is the nonzero constant \(12a\) for leading coefficient \(a\). The integer equalities in \(h,g\) and \(t\) are also equivalent to using the three standard power sums. This rigorous exact-fibre upper is not a modular energy bound; discretizing both lower frequencies without additional information costs true \((h,g)\) lattice widths.

## 3. Genuine next raw digit from the true two global defects

Work on a real raw-matching pair of lag quartets and derivative-unit coarse chart. On the upper half let \(r=x,s=y\bmod Q\), \(A=f'(r),B=f'(s)\), and \(a_1=(x-u)/Q,b_1=(y-v)/Q\) be actual integers. Write \(H=h/Q,\,G=g/Q,\,\tau=t/Q\) reduced modulo \(Q\). On \(A-B\) unit, true Taylor gives
\[
 H=a_1-b_1,\quad G=2r a_1-2s b_1,\quad \tau=Aa_1-Bb_1,\qquad
 G=\lambda H+\eta\tau,
\quad
 \lambda=\frac{2(As-Br)}{A-B},\
 \eta=\frac{2(r-s)}{A-B}.
\]
These are coefficients from just the two original upper source endpoints, before observing the individual target gaps. For pure cubes, \(\lambda=2rs/(r+s)\) on this chart. On the lower half one gets \(\lambda',\eta'\) from the two original lower source endpoints in the same way. They share the same original exact \(t\); no equality of alternate lags is used.

If \(\lambda-\lambda'\) is a unit and the exact original \(t/Q\) is given (or has zero residue because the actual mark is \(Q^2\mid t\)), the two **full original lower-moment defects**
\[
                 (h(P)-h(P'))/Q,\qquad (g(P)-g(P'))/Q
\]
modulo \(Q\) determine the two \(H,H'\) uniquely. This follows by subtracting the two affine equations, whose coefficient matrix has determinant \(\lambda-\lambda'\). Each \(H\) and the already fixed \(\tau\) then determine its genuine pair of divided raw gap digits, giving all four opposite raw roots modulo \(Q^2\) when the real source row is fixed. This is a local decoder and does not price an unknown pair of digit values, supply the old \(Q^2\) mark, or assert all coarse charts are regular. In particular using the exact value of \(t\) as a look-ahead when the physical source has not yet seen the partner would be invalid unless that value has already been selected.

[Finite regression](../experiments/raw_joint_moment_lag.js): 17,667 field pairing gates, 1,723,852 regular prime-power lifts, 12 exact whole-bank two-conductor norms and two private integer old-\(p^2\) decoders. The scalar phase lower (2) is exact orthogonality, not an inference from the fixtures.


## 4. Two fixed translated cubics, with a large simultaneously active subproduct

For \(j=1,2\) let \(t_j(P)\) be the actual four-root cubic difference using the same physical \(P\) with the fixed polynomial \(x\mapsto f(x+j)\). The constants cancel, and the exact integer identity is
\[
             t_j=t+3aj\,g+(3aj^2+2bj)\,h.
\]
The two lower-moment coefficient rows form a matrix of determinant \(-18a^2\) (order coordinates \(h,g\)). At \(Q\) coprime to \(6a\) this is a Fourier coordinate isomorphism on the original physical records. The old exact \(t(P)=t(P')\) means the resulting phase is literally
\[
        e_Q\!\left(\eta_1(t_1(P)-t_1(P'))
                    +\eta_2(t_2(P)-t_2(P'))\right).
\]
No fake resampling at shifted roots is involved: this is a different, fixed polynomial test of the same actual roots and unchanged weights. The mark \(Q\mid t\) plus \(t_1\equiv t_2\equiv0\bmod Q\) is also exactly the two ordinary-zero conditions in (1).

In these true translated coordinates define \(S(\eta)=\prod_{p\mid Q,\ p\nmid\eta_1\eta_2}p\), the factors at which **both** tests are active. For fixed \(S\), the number of modes in this band is at most \(2^{\omega(Q)}QS\): at a prime in \(S\) allow at most \(p^2\) pairs, at every other prime the union of the two inactive axes has at most \(2p\) pairs. Therefore the fraction with \(S\le K\) is at most \(2^{\omega(Q)}\tau(Q)K/Q\). In (2), discard this actual mode set instead of the two low-conductor sets, using the same triangle and Cauchy in the actual \(t\)-norm. If \(D_{Q;m}\ge Q^{-2+\gamma}T_m\), some true translated test of size \(\gg D_{Q;m}\) has \(S>Q^{\gamma/3}\), for the same subpower divisor assumption. This does not make the two parameters independent of the selected old modulus, and gives no matched upper on those active translations.

Finally, the relation to the earlier [public fixed \((t,K)\) fibre](https://github.com/Flatseafly/CubicMomentResearch/blob/f318a425e69944d691bdf23b08a985293f305c02/CMR_Community_Release_20261202/02_DK_Fiber.md) can be made exact. For \(F=x^3+v^3-y^3-u^3\) and \(K=(x-y)(x-u)(v-y)(v-u)\),
\[
                            12K=h^4+3g^2-4h F .
\]
Expanding gives the identity for all \(h\). Equivalently, \((h(x-v))^2-(h(x+v)-g-h^2)^2=(4hF-h^4-3g^2)/3\); its two linear factors are \(2(x-y)(x-u)\) and \(-2(v-y)(v-u)\). Thus the exact triple label determines the already known exact resultant label; that is not a new fibre-counting theorem or a bound on the number of resultant names. In pure cubes \(F=t\), and on actual raw matches with actual \(Q^2\mid t\) the quotient \(K/Q^2\equiv(g/Q)^2/4\bmod Q\) follows. This apparent square-class sign is forced by the real tangent coordinates themselves, not by scalar excess.

The same regression checks 1,299 true translated cubic modular gauges, the simultaneous-active mode count on three banks, and four private real \(K/Q^2\) angular checks.
