# Actual narrow score grids: two larger balanced rank-two windows under a real small-remainder condition

**The unrestricted cubic moment and the general \(W^{1/3}\) rank-two occupancy remain open.** This note treats a genuinely thin *score-union grid* on the same actual roots, not a free rational approximation or a marginal count that ignores the second digit. The unconditional [rank-two \(2/5\) theorem](../checkpoints/original-fixed-rank-cubic-score-prime-quotient.md) alone rules out a nearly linear \(n\)-root packet when the coefficient volume is \(W\le n^{5/2-\eta}\). The two conditional bounds below go beyond that volume, on different explicit small-remainder scales. Neither condition is supplied for the remaining generic tight moderate-width boxes.

## 1. Physical grid reduction

Fix the true cubic \(P\), and restrict actual roots to a single real monotone dyadic shell \(N\le x\le2N\), \(N\) sufficiently large depending on \(P\). Consider the actual set
\[
 {\cal H}=\{x\in[N,2N]\cap\mathbb Z:\ |P(x)-c-bk|\le B_0
                     \text{ for some }k\in\mathbb Z\},
 \qquad J=\max(2,N^3/|b|),\qquad E=C_P B_0/N^2 .
\]
The offset and nonzero real grid spacing \(b\) may be arbitrary. Assume \(E<1/8\); genuinely small \(J\) is trivial, so the displayed estimates concern \(J\) tending to infinity. On this same shell the physical inverse branch gives
\[
          x=\phi(k)+O(E),\qquad \phi(k)=P^{-1}(c+b k).
\]
Consequently each \(k\) accounts for at most a bounded number of genuine \(x\), and all relevant integers \(k\) lie in a bounded number of intervals of length \(O(J)\). Reflect \(k\) and the output sign if needed. The inverse is evaluated on the true high positive-output branch, extending the shell slightly for the score tolerance. With an integer shift of the index and a real offset of size below one, its phase is a derivative-controlled perturbation of a constant times \(u^{1/3}\) on \(u\asymp J\). Concretely the convergent Puiseux expansion
\[
       P^{-1}(s)=a_f^{-1/3}s^{1/3}-b_f/(3a_f)+O_f(s^{-1/3})
\]
and its fixed-order differentiated versions give relative \(O_f(N^{-2}+J^{-1})\) errors for each required derivative after this shift. In particular
\[
                 |\phi'''|\asymp_f N/J^3
\]
with a fixed sign throughout the relevant shell.

Two independent legitimate ways to obtain this data are useful.
* **Direct near-parallel strides.** If a supplied rank-two presentation has \(P(x)=a+g u+h v\), \(h=jg+r\) for an integer \(j\), use the *actual* integer \(k=u+jv\), grid step \(b=g\) and error \(B_0\ll |r|V\). No invertible residue hypothesis is needed, and the offset can center the actual \(v\) range.
* **Actual rational phase with small predecessor.** Suppose the given genuine carrier already obeys \(\|\alpha P(x)-\theta\|\le\tau\), and \(\alpha\) has reduced rational terminal denominator \(Q\) with penultimate denominator \(q_0<Q\). For its predecessor \(a_0/q_0\), multiply the inequality by \(q_0\). The true score obeys \(|(q_0\alpha-a_0)P(x)-q_0\theta-k|\le q_0\tau\) for an integer \(k\). Since \(|q_0\alpha-a_0|\asymp Q^{-1}\), this gives the above actual grid at \(|b|\asymp Q\), \(B_0\ll Qq_0\tau\). There is also the associated exact congruence \(a_0P(x)\equiv-k\bmod q_0\), not needed for these upper bounds. A primitive genuine score box gives one such rational carrier using an inverse of one stride modulo the other, with \(\tau\ll V/q\), \(q\) the stride modulus. But the existence of the favorable \(q_0\) is **not** automatic. The [previous rational gap analysis](../notes/real-cubic-bohr-rational-gap.md) treats its own narrow \(n^{-4+o(1)}\) carrier scale and is not substituted for the two estimates below.

## 2. Small grid error: the four-row inverse determinant and actual sublevel lengths

Put
\[
       R_0=1+\min\{J^{1/2}N^{-1/6},\ E^{-1/3}\},
\]
where the second term in the minimum is omitted for \(E=0\). Then
\[
       \# {\cal H}\ll_f
         (1+J/R_0)\bigl(1+J(E/N)^{1/3}\bigr).
\]
To prove it partition the genuine \(k\)-intervals into subintervals of length a sufficiently small fixed multiple of the minimum defining \(R_0\), using unit cells if that length is below one. On any four different genuine indices form the integer determinant
\[
                     \det[\,1,\ k,\ k^2,\ x\,].
\]
Subtract from the last column the quadratic Taylor polynomial of the real inverse at the interval center. On a local interval of length \(R\), the remaining column is \(O(E+NR^3/J^3)\). Translating the power columns about the same center gives the bound \(O(E R^3+N R^6/J^3)\) on the determinant, strictly below one at the selected scale. Thus it vanishes. There is a single rational quadratic \(Q_2(k)\) reading every actual \(x\) in that interval if there are at least three distinct indices, by unique quadratic interpolation; fewer are harmless.

It would be wrong to count all integer points on this rational quadratic just from its formal degree. On this same real interval the analytic function \(\phi-Q_2\) has third derivative bounded below in absolute value by a constant times \(N/J^3\), with fixed sign. The set \(|\phi-Q_2|\le E\) has only a bounded number of components by Rolle's theorem on the two level equations. In every component of length \(R'\), a divided difference on four equally spaced real points gives \(R'^3\ll E J^3/N\). Thus the whole genuine interval has only \(O(1+J(E/N)^{1/3})\) integer indices giving a hit, proving the claimed sum. This uses the third derivative of the **inverse real curve**, not a hypothetical small denominator of the quadratic auxiliary.

In particular if \(J\ge N^{1/3}\) and \(B_0\ll N^3/J^3\) (with \(E<1/8\) as above), this is
\[
                         \# {\cal H}\ll_f 1+J^{1/2}N^{1/6}.
\]
At critical \(N\asymp n^2\), take \(J\le n^{4/3-\eta}\); the bound saves a fixed power from \(n\). For a balanced physical presentation \(U,V,J\asymp n^\lambda\), \(\lambda<4/3\), it applies, for example, whenever the actual stride remainder satisfies \(|r|V\ll n^{6-3\lambda}\), or whenever \(Qq_0\tau\) satisfies that inequality. In the direct stride formulation the condition allows \(|r|\ll n^{6-4\lambda}\), strictly more than the constant score pads already payable by just listing their integral offsets. This conditional balanced branch covers volume up to \(n^{8/3-\eta}\), not just the \(5/2\) threshold.

## 3. Larger grid error: exponent-pair discrepancy on the same genuine inverse curve

Use [Bourgain, Section 5, Theorem 6](https://arxiv.org/pdf/1408.5794v2), with exponent pair \((13/84+\epsilon,55/84+\epsilon)\). The smooth phase definition can also be checked in [Montgomery–Vaughan, Chapter 17, Definition 17.2](https://public.websites.umich.edu/hlm/math775/ch17.pdf): on a dyadic argument scale the derivatives must approximate those of a fixed monomial, not merely have a bound on one derivative. Here the inverse Puiseux description above supplies that condition with \(\theta=2/3\) in that notation; the fixed necessary order of differentiation has arbitrarily small relative errors for large \(N,J\). This remains so after multiplying the phase by a positive integer harmonic. The phase amplitude scale is \(N\), the argument scale is \(J\), and the derivative scale is \(N/J\).

Use a positive Fejér majorant of order \(\min(H,\lfloor (8E)^{-1}\rfloor)\), with order \(H\ge2\) when \(E=0\). Its constant term gives \(O(JE+J/H)\). Summing the nonzero harmonics by the exponent pair gives
\[
 \# {\cal H}\ll_{f,\epsilon}
  M^{O(\epsilon)}
     \left(1+JE+J/H+
           (H N/J)^{13/84} J^{55/84}+J/N\right),
\]
for \(H\) at most a fixed power of the physical height. The reciprocal-derivative term in the usual exponent-pair form contributes \(O(J/N)\) after the harmonic sum and normalization. The \(M^{O(\epsilon)}\) may be made arbitrarily small on the polynomial-height applications. No irrational phase equidistribution or main-term assumption has been inserted; this is an upper on true root bins.

At \(N\asymp n^2,\ J\le n^\lambda\) with \(1<\lambda<71/55\), take \(H\asymp n^{\lambda-1+\sigma}\), with fixed \(\sigma>0\) sufficiently small relative to the gap from \(71/55\). If \(E\ll n^{1-\lambda-\sigma}\), then \(JE,J/H\ll n^{1-\sigma}\), and the pair term is at most
\[
                    n^{13/84+(55/84)\lambda+(13/84)\sigma+o(1)},
\]
also power-small compared with \(n\). This is a genuine saving in the previously unproved conditional volume range \(n^{5/2}\lesssim W<n^{142/55}\) on a balanced physical family \(U,V,J\asymp n^\lambda\). On a near-parallel true score presentation it suffices that \(|r|V\ll n^{5-\lambda-\sigma}\), much weaker than the determinant branch's pad condition; equivalently \(|r|\ll n^{5-2\lambda-\sigma}\) if \(V\asymp n^\lambda\). For the true predecessor version substitute \(Qq_0\tau\) for \(B_0\). At \(\tau\asymp V/Q\) this permits \(q_0\ll n^{5-2\lambda-\sigma}\).

The need to pay \(J/H\) is essential in this range. For example, the classical exponent pair \((2/7,4/7)\) has a promising first term with \(H\) only subpower, but this leaves \(J/H\) much larger than \(n\). After choosing a valid Fejér resolution its threshold here is only \(\lambda<5/4\), not \(3/2\). Optimizing the harmonic error is not a way to pretend the extra residue progression was imposed.

Neither actual width normalization by [thin-strip reboxing](https://github.com/Su-long-ai/math/blob/f1dbbc711aca9613706d56def5eccc7660ba00a2/notes/support-rank-two-true-score-strip-area-reboxing.md), properness of the original GAP, nor the fact that an occupancy count is almost linear implies the favorable small remainder used in this note. The balanced generic strides and actual dispersed raw alphabet outside the stated hypotheses remain unrestricted.


### Exact small rational direction, without formally independent slope assumptions

The direct grid version works for any actual integers \(p,q\), \(q\ne0\), with score-stride remainder \(r=q h-p g\). Indeed on the true coefficient rows
\[
       q(P(x)-a)=g(q u+p v)+r v ,
\]
so \(k=q u+p v\) is the single exact integer grid label, the real physical spacing is \(b=g/q\), and the genuine score pad is \(B_0\ll |r|V/|q|\). The parameters become \(J\asymp |q| N^3/|g|\) and \(E\ll |r|V/(|q|N^2)\), without paying the coefficient volume of a formal unimodular change of coordinates. Thus a supplied small-denominator rational relation between the two true strides suffices whenever these **same** pad and index conditions hold. Increasing the denominator worsens \(J\), so Dirichlet's theorem with a large free denominator does not supply either theorem's hypotheses. This is not a product of two separate projected minors.

### Exact GitHub validation

[Run 48793592996, job 150012777033](https://github.com/Su-long-ai/math/actions/runs/48793592996/job/150012777033) at [fa6bda92](https://github.com/Su-long-ai/math/commit/fa6bda926e65d9f0206822746771342b86ceccf9) checks exact integer score grids for the pure cubic and \(x^3-7x\), with four genuinely different original \(x\)'s on a local rational inverse quadratic, and rejects the adjacent spurious lift by the actual score interval. It also checks 18 actual cubic roots of one proper primitive near-parallel box whose terminal denominator is \(1000000000000000001\) and predecessor denominator is 1, including its explicit native digit congruence. The finite evidence validates the arithmetic interfaces; the smooth estimates and asymptotic exponent thresholds are the proofs above.
