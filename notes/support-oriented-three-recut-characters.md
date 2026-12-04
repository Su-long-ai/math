# An oriented quotient of the three complete recuts is an exact old Paley ratio

This strengthens [the three-complete-recut quadratic hexagon](original-three-complete-recut-quadratic-hexagon.md). Keep exactly the same original eight roots, fixed old native field, and positive padded auxiliary bins. Use the **oriented** product \(V_1V_2/V_3\), with axis 3 the original shore axis. The coupled secant/curvature factors cancel **exactly** on every crossing face, not merely modulo squares: the leftover on the two internal faces is a true unary calibration on each original complete record. The resulting fixed-character operator and simultaneous phase patterns hold for every old nonprincipal multiplicative character of any order, including primitive ones. They concern this genuine complete three-recut quotient, not a selected single cut and not its arbitrary additive decoration.

## 1. Exact rational decomposition in the original shore partition

Use the literal axis and orientation conventions of the linked cube note. Write \(s_{ijk}=f(x_{ijk})\), and
\[
 P_E=s_{100},\ Q_E=s_{010},\quad P_F=s_{101},\ Q_F=s_{011}.
\]
Write \(\psi(E)=\phi_{21}^{3=0}/\phi_{12}^{3=0}\) for the two exact orientations of the original first internal face, and \(\psi(F)=\phi_{21}^{3=1}/\phi_{12}^{3=1}\) for the corresponding second. These are functions of the actual complete row on one shore only. Also write
\[
 B(E)=\frac{(s_{100}-s_{000})(s_{110}-s_{010})}
              {(s_{010}-s_{000})(s_{110}-s_{100})}.
\]
Then the identity is
\[
 \boxed{\displaystyle
     \frac{V_1V_2}{V_3}
       =\psi(E)\psi(F)B(E)\,
                       \frac{Q_F-Q_E}{P_F-P_E}.}                    \tag{1}
\]
This is a signed rational identity with the actual denominators, not an equality after discarding residual squares by character choice.

To verify, take the definitions
\(V_1=\prod\phi_{13}/\prod\phi_{12}\),
\(V_2=\prod\phi_{21}/\prod\phi_{23}\),
\(V_3=\prod\phi_{32}/\prod\phi_{31}\),
where each product visits both parallel faces. The internal faces leave the exact factors \(\psi(E)\psi(F)\). For the {1,3} crossing faces \(\phi_{13}\phi_{31}\) is an actual face-transpose product, equal to the score differences in directions 1 and 3 out of the corresponding starting vertex. The {2,3} products \(\phi_{23}\phi_{32}\) enter with the inverse sign and give the inverse of the analogous direction 2 and 3 differences. The common crossing edge \(s_{001}-s_{000}\) thus cancels **exactly**. The two remaining crossing factors yield \((Q_F-Q_E)/(P_F-P_E)\), and the four remaining direction 1,2 edges lie entirely in \(E\) and produce \(B(E)\). In each crossing transpose the actual N and D determinants interchange with two minus signs, whose quotient is positive; no root order, scalar equality, or raw endpoint is replaced. Every \(V_i\) uses two real equal levels in its own cut, but only the original two levels need be divisible by the observed old p.

For quadratic characters inversion of the third word is immaterial. Indeed the ratio in (1) then gives the same signs as their earlier positive product; at higher order the inversion is essential. The removable remaining quotient on the internal faces is not silently erased from an exact receiver: it is **unary** only for the operator in the original shore partition.

## 2. Every fixed old nonprincipal character

At the same old prime \(p\), extend a fixed nonprincipal character \(\chi\) by zero at zero. The actual numerator/denominator crossing ratio in (1) separates into
\[
            D_\chi(Q_E,Q_F)D_{\bar\chi}(P_E,P_F),
             \qquad D_\chi(a,b)=\chi(b-a).
\]
Each complete finite-field \(D_\chi\) has singular norm \(\sqrt p\): its row Gram has diagonal \(p-1\) and off-diagonal \(-1\) by the complete difference-ratio substitution. Thus the exact tensor, pulled back to the true original antidiagonal head features, has norm \(\ll Lp\). The multiplicity is the same actual old *sum* decoder as in the linked note: the two known head-score residues have at most three choices of native roots each and ambient raw isolation lifts them; then those two actual antidiagonal roots leave a known nonzero \(\,t+P_E^{\rm exact}+Q_E^{\rm exact}\,\) **sum** of the other two scores in the original strict positive tail, read by the real binary divisor identity. No difference decoder is substituted.

Multiplying by the exact characters of \(\psi(E)B(E)\) and \(\psi(F)\) is merely row/column scaling by units. The original all-six-faces-live exclusions are the same as in the [three-recut quadratic source](original-three-complete-recut-quadratic-hexagon.md#2-a-fixed-old-prime-operator-with-only-two-crossing-score-edges): internal old charts are already screened, and each row of the crossed-hole graph has \(Ln\) genuine partners because a candidate target chord lies on a true bounded-degree N or D plane curve or a fixed actual head-score level, then its known other true score reads at divisor cost. The reverse degree has the same bound. Thus restoring the actual zero on these holes adds at most \(Ln\) to the full operator norm. This handles the specified live mask, not an arbitrary further bounded Schur mask.

Consequently, on any true b-row subroster with its comparable dyadic weights, any unit-bounded predictor of rank at most R has normalized correlation with this **same old** oriented full recut quotient at most
\[
                         L(p+n)\sqrt R/b
\]
by Schatten duality and the dyadic weight scaling. The statement is deterministic for each nonprincipal \(\chi\), including order \(p-1\); it is not Haar over old characters and does not rely on independent choices in the three cuts.

## 3. Exact cyclic phase-pattern counts at that fixed character

Let \(h\) be the order of this fixed old character. On a fixed bounded simple graph of actual original row positions, prescribe any cyclic interval \(I_e\) of its \(h\) possible complex phase values for the genuine observable \(\chi(V_1V_2/V_3)\) on each edge. Keep the same original auxiliary positive bins, masks, and actual weights as the quadratic pattern lemma, and test any bounded function of the entire true auxiliary native state tuple, optionally with genuine unary recalibrations. The relative mass is the same mass without those phase restrictions times
\[
                          \prod_{e\in G}|I_e|/h
\]
up to normalized error
\[
                   O_{G}(L(\log(2h))^{|G|}(p+n)q/b).
\]
Here \(|I_e|\) is the number of discrete phases, so there is no approximation or boundary loss in the mean. The fixed character need not be quadratic; if h=2 this recovers the earlier full recut sign pattern.

Indeed an interval indicator on the cyclic group of order h has Fourier coefficient sum \(O(\log(2h))\) by the finite geometric progression formula, with constant coefficient exactly \(|I_e|/h\). In any nonconstant term of the graph expansion fix all vertices except the endpoints of a single oscillatory edge. It now uses the same complete quotient word at \(\chi^k\), \(0<k<h\), which is nonprincipal and satisfies the uniform upper of §2, independently of order. All other edges become just unary or constant; the auxiliary state table has rank \(\le q^2\). Charge the actual phases' face holes and raw collisions as in the original source (normalized \(O_G(Ln/b)\)). Summing the coefficient bounds proves the claim. In particular this is power-small on the full original hard-bin normalization whenever \(\beta+2\sigma+\varepsilon_1<\delta\), with the exact conventions of the earlier positive pattern theorem.

This result applies to a bounded auxiliary test in the same physical stock, and to the **full coupled** words in the oriented three-cut combination. It neither licenses choosing a new static physical pair mask from the observed old phase nor isolates a comparable linear signed lower for any single cut. As with the quadratic hexagon, one cannot substitute an unrelated conductor or assume that the two switched levels are divisible by the original prime. The scalar proof remains open.

[Exact finite check](../experiments/support-oriented-three-recut-characters.py): original \(p=30029\), \(q=37\), \(t=-43992485\) true nongauge fixture, all 12 ordered pairs of the four actual sixteen-root records, 72 native character checks including primitive and quadratic powers, and 24 alternative-cut levels genuinely **not** divisible by the original p. The arithmetic test checks (1) as a rational equality before comparing its native character exponents.
