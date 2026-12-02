# Why the original OT circle does not supply an affine-deformation variable

**Exact affine symmetries, true shifted-pair retention bounds, and one genuine second-digit phenomenon.** This examines the missing bridge after [the cyclic logarithmic twist](support-native-cycle-logarithmic-lift-nonresonance.md). The fixed cyclic coefficient is preserved by common scaling. Shared or independent translations instead kill almost all true twice-marked pairs. There is a natural, exactly uniform switched second digit for one block if one keeps only **native equality modulo \(q^2\)**, but it disappears on restoration of the literal scalar equality, and it cannot be synchronized on the whole true cycle even at that modulus. The unrestricted scalar eighth remains open.

Use literal positive pure-cube coordinates on the [original weighted cycle cell](support-native-cycle-weighted-ot-occupancy.md). For a stored native edge \(e=(X,Y;A,B)\) in the B04 order, write
\[
 a_e=X^3-Y^3,\quad t=a_e+A^3-B^3,\quad
 L_e=X-Y,\quad N_e=X^2-Y^2,\quad
 H_e=X-Y+A-B,\quad Q_e=X^2-Y^2+A^2-B^2 .
\]
The companion original score is \(b_e=B^3-A^3=a_e-t\). All comparisons below use this same fixed nonzero t, one native p, and a genuinely independent switched prime q marking \(a_e-a_f\), \(q\nmid t\). The two original p factors in a matched pair are \(w_e w_f=1/(H_{p,a_e}H_{p,a_f})\), not moment \(H_e,H_f\). Write \(s_0=a_e\bmod q=a_f\bmod q\) for the known original switched colour.

## 1. Common scaling and original theta integration

For a common positive integer scale \(\lambda\) prime to both marks, all true exact scores and exact t multiply by \(\lambda^3\). The two prime partitions are permuted by multiplication by \(\lambda^3\), preserving every full-source population and padded weight, with the **same n**. The integrated original Fourier trace is unchanged: replacing \(\theta\) by \(\lambda^3\theta\) preserves the circle measure. For a cycle, \(Q_i\) scales by \(\lambda^2\) and each actual endpoint code \(X_i\widehat Q_i,Y_i\widehat Q_i\) by \(\lambda^3\). Hence
\[
          \mathcal H_{\lambda C}(z)=\mathcal H_C(z/\lambda^3),\qquad
          \mathcal H_{\lambda C}(\lambda^3 t)=\mathcal H_C(t).
\]
The exact derivative and the ratio z/t at its true evaluation are invariant, and the untwisted z=0 is also fixed. The log coefficients scale by \(\lambda^{-3m}\) with no new free circle coordinate. For literal rational homotheties on integer roots the exact counting identity still holds on the physical output, but preservation of the entire circle integrand need not be an integer multiplier in that convention; this statement about integrated torus substitution was for integer scaling.

Across exact t-cells a **fixed exact ordered shape word** cannot help with this. Its pure switch equations are homogeneous of degree three in the literal W coordinates, with right sides \(\pm t\). Normalizing by a real cube root of \(|t|\), the same no-identity cap gives \(O_k(1)\) possible templates (include the sign bit). All actual integer lifts of one template are integer multiples of a primitive physical vector, with literal scale \(\lambda\), t value \(\lambda^3t_0\), and the identical evaluation at true z=t after the corresponding change of scale. There is also an optional true global **native four-root gcd** deletion on the affine hereditary extremizer. If all four roots of one native block are divisible by \(m\ge n^\theta\), put them in the actual \(A_m\), one raw residue class because the normalized affine coefficients are coprime. Hölder and the hereditary AP bound give a count
\[
 T^{1/2}E_8(A_m)^{1/2}
      \ll T\min(M,m)^{-\eta_0/2}(|A_m|/n)^{(5+\eta_1)/2}.
\]
Here \(M,n,T\) and the two fixed positive affine exponents have the usual original meaning. The sum of \(|A_m|\) over the nonzero root divisors is \(nM^{o(1)}\); choosing a sufficiently small divisor exponent yields a power saving. Hence in the retained cells the common gcd of all physical roots of any genuine chosen cycle is \(\le n^\theta\). The total reuse of one exact word across t is only \(O_k(n^\theta)\), with \(\theta>0\) arbitrarily small. This does not bound the number of words. It also shows why averaging t **within one exact shape template** is not an independent spectral variable.

The unchanged Fourier equality involves \(D=(a_e-a_f)-(b_e-b_f)=0\), and a common theta shift multiplies every retained physical pair by \(e(\theta_0D)=1\). The q-colour projector characters also take value one on an already retained pair: \(e_q(j(a_e-a_f))=1\). The two exact q quotients are the same \(\kappa=(a_e-a_f)/q=(b_e-b_f)/q\). Thus using one second-digit phase and its conjugate from the two axes cancels, whereas inserting only one is a new asymmetric twist. More generally the exact theta decomposition at \(q^j\) is
\[
  1_{D=0}=\left(q^{-j}\sum_{\ell=0}^{q^j-1}e(\ell D/q^j)\right)
             \left(q^j\int_0^{1/q^j}e(\beta D)\,d\beta\right).
\]
The first factor is a congruence, the second kills the nonzero aliases; its exact t cannot be replaced by the first factor when trying to supply q digit variation. These identities apply to the defined integrated OT with its original pads. An external signed band weight would need its own comparison, not a free insertion in this orthogonality.

## 2. Both translations and asymmetrical scales: physical congruence retention

For the actual affine shift \(x\mapsto\lambda(x+r)\) on one block, its new primary value and native level are
\[
  a'_e=\lambda^3(a_e+3rN_e+3r^2L_e),\qquad
  t'_e=\lambda^3(t+3rQ_e+3r^2H_e).
\]
With one shared translation \(r\) on the whole input and distinct frozen primary chords, \(a'_e-a'_f\bmod q\) has at most two zero r residues (scale a q-unit). Indeed if \(L_e=L_f\bmod q\) and \(N_e=N_f\bmod q\) as well, their signed gap and sum agree, forcing their literal endpoints modulo q to coincide, excluded by the actual full q-clean support. At the exact native level a nonzero shared translation preserves \(t'_e=t'_f\) only if \(Q_e-Q_f+r(H_e-H_f)=0\).

For *independent* shifts r on e and s on f, at any fixed scale ratio \(\rho=(\mu/\lambda)^3\in\mathbb F_q^\times\), the necessary congruences for keeping literal new level equality and the switched prime q are
\[
 \begin{split}
 H_e r^2+Q_e r-\rho(H_f s^2+Q_f s)&=(\rho-1)t/3,\\
 L_e r^2+N_e r-\rho(L_f s^2+N_f s)&=(\rho a_f-a_e)/3.       \tag{*}
 \end{split}
\]
We use good q with nonzero \(H_i,L_i\) and \(N_i/L_i\ne Q_i/H_i\) on both actual blocks. This last inequality is just “native primary pair sum differs from the native companion pair sum,” since the true other signed gap is nonzero. If not already retained, the exact zero sum/ordinary cases each fix one of four roots from the other three and cost \(n^{5+o(1)}\) on original matched pairs. Each remaining edge attaches only \(O(1)\) excluded q's to its actual nonzero factors. These are valid per-edge masks in the original positive supplier and whole-cycle averaging.

The two conics in (*) are not proportional, by comparison of the \(r^2,r\) coefficients; no shared vertical/horizontal line is possible because both quadratic coefficients at each conic are nonzero. A possible shared line thus has \(s=m r+b\) with \(m\ne0\). Put \(S_i=N_i/L_i\). Compare its coefficients in the second conic: \(L_e=\rho m^2L_f\), \(S_e=(S_f+2b)/m\), and \(a_e=\rho(a_f+3bN_f+3b^2L_f)\). The pure cubic difference written as \(a=(L^3+3LS^2)/4\) then gives
\[
                          (\rho m^3)^2=1,\qquad
                          \rho=(L_e/L_f)^3. 
\]
Thus **at most one ratio** can have a common component, even without assuming a prior colour equality at q. For every other ratio, Bézout gives at most four pairs \((r,s)\) of residues. At the exceptional ratio there are only \(O(q)\), trivially using the second quadratic. If scale ratios are sampled uniformly from the cube subgroup and both shifts uniformly at q, average retention is \(O(q^{-2})\), even if the new prime q had not marked the original pair.

With \(\rho=1\) and the original already matched colour \(a_e=a_f\bmod q\), the shared line's constant terms force \(b=0\) or else \(b=-Q_f/H_f=-N_f/L_f\), prohibited. Thus \(b=0\) and \(m^6=1\). From \(S_e=S_f/m,\ L_e=m^2L_f\), the primary roots modulo q are either \(m^2(X_f,Y_f)\) or \(m^2(-Y_f,-X_f)\); the factor \(m^2\) is a cube root of unity. Both violate the genuine \(\pm\)-score-clean disjointness. So for that original OT atom even **independent** shifts at common scale have at most 4 admissible residue pairs, without a split/inert exception. A discarded nontrivial exact same-gap family is not being used to obtain this fixed-q conclusion.

One may instead allow the mark to **change** q within a new admissible q-bank at common scale. For a pair with distinct exact \(L_e,L_f\), the exceptional \(\rho=1\) primes are only the \(O(1)\) prime divisors of \(L_e^3-L_f^3\) in that bank; summed over q, uniform shifts preserve the required congruences with count expectation \(O(1/Q)\) per true pair. In the selected cell equal exact L pairs themselves cost only \(E n^{1+o(1)}\) raw with true q labels: for fixed L one root fixes the entire primary chord and the exact t fixes the other at divisor cost. The shifted sieve uses the admissible q channel (unit and unequal-sum gates already declared), not unrestricted equality at the finitely many excluded characteristics. These bounds concern retaining original real pairs; if an altered source provides entirely new pairs that is a different theorem.

There is a stronger exact-height limit for specified **absolute** rational scales \(\lambda,\mu\) of polynomial height. Writing \(r=\delta/\lambda,\ s=\eta/\mu\), the exact native equality in (*) before reducing q gives a quadratic norm. For example at common scale
\[
 H_f(2H_e r+Q_e)^2-H_e(2H_f s+Q_f)^2
          =H_fQ_e^2-H_eQ_f^2.
\]
With general fixed absolute scales the normalized square-completion constant is proportional to
\[
    (Q_e^2/H_e-4t/3)-\rho(Q_f^2/H_f-4t/3).
\]
For any fixed, possibly first-block-dependent \(\rho\ne0\) chosen before seeing the partner's moment data, the zero-constant branch is a bounded-degree true moment-plane curve in the partner; it is paid by the [actual moment-plane theorem](support-uniform-true-moment-plane-curve-escape.md). For every remaining original pair, for each fixed actual scale pair, all polynomial-height **integer physical shifts** \((\delta,\eta)\) preserving exact native equality cost only \(M^{o(1)}\), even before imposing q. Indeed denominator clearing now uses fixed scale denominators and yields a homogeneous binary quadratic norm at a nonzero constant, via the displayed completed squares. Divisor counts on norm ideals and polynomial-height unit logarithms give the bound uniformly in the quadratic field, including the split product-of-two-linear-factors case. Specifying only a ratio while letting both absolute scales and denominators vary would not justify a divisor count of all rational conic points together.

## 3. A genuine natural second digit, and the exact obstacle

There is a positive two-digit fact, stronger than just saying all shifts are bad. Trim the exact locus \(tN_e-a_eQ_e=0\): after the two primary roots and one companion root are actually chosen, this is a nonzero cubic in the last companion root (the primary \(N_e\ne0\)), so at most \(O(n^3)\) native blocks, and at most \(n^{5+o(1)}\) original pairs with same exact t. For each retained actual edge exclude q dividing this nonzero integer, costing only \(O(1)\) q's per edge and compatible with the true whole-cycle selection.

Now make a one-sided **literal integer** affine perturbation of e, leaving f fixed, with scale \(1+pq r\) and translation \(pq s\). Its actual old p and q first residues are unchanged. Modulo \(q^2\) the new native level equals t if and only if
\[
                   t r+Q_e s=0\bmod q .
\]
On this line, the true new inter-block switched quotient has second digit
\[
            \kappa'=\frac{a'_e-a_f}{q}
                     \equiv \kappa+3p(a_e r+N_e s)\pmod q .
\]
The determinant \(tN_e-a_eQ_e\) is a q-unit, so as \((r,s)\) runs along the allowed line, \(\kappa'\) runs bijectively through the q possible values. This is actual two-digit uniformity **for modular native equality**, not a model assuming independent digits on the original exact pairs.

Restoring exact t kills the putative new average. For any one-sided rational affine map \(\lambda=a/b\ne0,\ \delta=c/b\) in reduced scale form that sends all four true input roots to integers, the denominator b divides the gcd of their nonzero differences. The form \(c/b\) follows from even one integral output. If the untransformed block remains at the old literal level t, then
\[
                  a^3t+3a^2cQ_e+3ac^2H_e=b^3t
\]
and coprimality gives \(a\mid t\). There are divisor-many choices of a,b, then at most two c (or one in a linear case); \(H_e=Q_e=0\) would force \(t=0\) for two plus and two minus cubes, by equal sums and products. Thus **only \(M^{o(1)}\) true integer-output, exact-level affine maps** are available at any one true block, not the q choices of its modular line. High root spacing independently rules out realizing small score dithers by intact actual roots. At macro height \(X\gg M^{1-o(1)}\), adjacent positive cube scores are \(\gg M^{2-o(1)}\gg Q^2\) in the local scale. A true nontrivial root move preserving its q residue is at least q in the physical coordinate. And on the original whole-q-injective input, any such q-congruent move that stays in the same actual root set is literally the identity.

The second-digit phenomenon also fails to extend to a **whole-cycle affine perturbation**, even before exact equality. Use the [rooted exact square defect bound](support-native-cycle-logarithmic-lift-nonresonance.md#1-exact-derivative-signed-moment-tags-and-both-kinds-of-true-fibres) and the trace mask to make the stored \(Q_e\)'s distinct on every selected cycle; then actual differences exclude \(O_k(1)\) bad q per baseline cycle. The same q-dependent packing average permits that extra screen. A common \(1+pq r,\ pq s\) applied to a whole cycle can preserve one common new native level modulo \(q^2\) only if \((Q_e-Q_{e'})s=0\bmod q\), hence \(s=0\). For two independently deformed whole cycles to have the same new level modulo \(q^2\) then forces \(r_C=r_D\bmod q\), because \(q\nmid t\). Only common scaling remains at this digit, and since it is \(1\bmod q\), \((a_e-a_f)/q\bmod q\) does not change for the matched pair. This uses actual cyclic-edge moments, not a disjoint synthetic model.

Root-specific q-congruent changes can indeed preserve cycle equations modulo \(q^2\) (choose a first-order score displacement at each physical vertex, and on private companion roots solve each edge's single linear condition; cubing derivatives are units). This does not evade the exact and whole-q-injective obstacles. It is not stated that proof of the full Fourier estimate is impossible; it is stated that these natural deformations do not supply its independent complete q-average while keeping the genuine source.

## 4. Explicit digit budget in the original weights

Even if a new **arithmetic forecast of actual digits**, rather than a deformation, is supplied, the score range must be respected. Fix the actual first block and q, and prescribe one residue of the actual switched quotient \(\kappa=(a_e-a_f)/q\bmod q^d\). There are
\[
                O(1+M^3/Q^{d+1})
\]
integer candidate exact quotients. Each pins the actual partner scores \(a_f=a_e-q\kappa\), \(b_f=a_f-t\), and gives divisor-many genuine lifts. Thus for \(J\) such residues per first block, q, the count on the selected true cell is \(O(Q E J(1+M^3/Q^{d+1})n^{o(1)})\). With the original four reciprocal floors its comparison to true supply requires
\[
                   J(1+M^3/Q^{d+1})\ll E/Q
\]
with fixed slack. At \(M\asymp n^2\) and the near-\(n^{1+\mu}\) switched bank, the first one or two quotient digits alone do not reach this budget by Archimedean size. The fact \(q^2>M\) concerns physical **roots**, not their cubic scores of height \(M^3\). Conditioning on a q attached to a true \(a_e-a_f\ne0\) also allows only divisor-many q choices for a given pair; larger bank equidistribution of unrestricted primes is not an independent conditional digit source.

The unresolved comparison is a signed arithmetic effect present in the original exact Fourier–OT, rather than a variable available only after deforming nonmatching blocks or weakening equality modulo \(q^2\).

[Exact regression on an existing genuine twice-marked physical pair](../experiments/check_support_ot_affine_second_digit.py) rechecks the affine expansions, the finite-field conic count for every scale ratio in that field, and all q actual one-sided second-digit perturbations, most of which are explicitly nonzero exact-alias differences.
