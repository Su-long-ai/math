# Same-sign score rows make native variance small, but do not supply its scalar lower

**Status.** A true alternative positive first-prime row construction and an exact diagnostic for the missing scalar comparison. The new native three-code has its nonprincipal variance at the target scale on the fixed-ratio large-prime bank, with no companion regularity needed. This does **not** bound the exact-carry collision energy driving the original scalar inverse. One cannot simply replace the old reciprocal difference-row coefficients by this measure in an existing operator.

## 1. Rebuild the first walk, rather than rename its weights

Take \(F(\alpha)=\sum_{x\in A}u_x e(\alpha P(x))\), \(\lvert u_x\rvert\le1\), and \(n=|A|\). Write \(U=(x,w)\) for the actual ordered same-positive pair, \(T(U)=P(x)+P(w)\). Remove the usual single exceptional binary score \(S_*\), whose physical pair count is \(O_P(n)\) on a fixed monotone tail, and put
\[
 R_g=\{U:T(U)\equiv g\bmod p,\ T(U)\ne S_*\},\qquad
 N_g=|R_g|,\qquad
 L_g(\alpha)=\sum_{U\in R_g}u_xu_w e(\alpha T(U)).
\]
This is not A01's old opposite-sign row \(P(x)-P(y)\). Define its actual alternative positive walk
\[
 G_p(\alpha)=\frac1{n^2}\sum_{g:N_g>0}\frac{|L_g(\alpha)|^2}{N_g}.
\tag{1}
\]
On a true ratio band \(B_\lambda\) with \(\lambda n\le |F|\le 2\lambda n\), if \(\lambda^2 n^2\) dominates \(n\), Cauchy gives \(G_p\gg\lambda^4\): \(\sum_g L_g=F^2-O_P(n)\), and \(\sum_g N_g\le n^2\). The constant coefficient of (1) is at most \(D p/n^2\), where \(D=M^{o(1)}\) is the nonexceptional exact binary-score multiplicity. Indeed the true within-row zero-frequency mass \(\sum_s |r_u(s)|^2/N_g\) is at most \(D\) per nonempty row. Choosing the original first-scale range \(p\ll \lambda^4n^2/D\) with sufficiently small constant thus gives a genuine nonzero-frequency walk \(V_p=G_p-[G_p]_0\gg\lambda^4\) on the same band. Its individual physical record \((U,V)\) has exactly \(1/(n^2N_g)\) of nonnegative base mass, with the honest root phases, and its true exact nonzero frequency \(t=T(U)-T(V)\) is divisible by \(p\).

No old marked edge or old \(N_g\) has been relabeled. This is a different inverse run directly from the same \(F\), sharing the ordinary exact-root sign pattern but with its own genuine row denominator.

## 2. The complete centered native statistic of this new measure is easy

Push its untrimmed physical positive base mass (or any genuine deletion) to the old-type native code \((C,A,B)=(T(U)\bmod p,\Phi(U)\bmod p,\Phi(V)\bmod p)\). Let \(f_C\) mean the marginal mass over all code points with first coordinate \(C\). Since \(C\) is **now the actual row**, not a cross-feature,
\[
 f_C\le\frac{N_C^2}{n^2N_C}=\frac{N_C}{n^2}.
\tag{2}
\]
For a typical prime in a polynomial-size bank of scale \(P\), 
\[
 \sum_C N_C^2\ll M^\eta \big(n^2+n^4/P\big).
\tag{3}
\]
The exact equal pair-score contribution to the prime-averaged residue collisions is at most \(D n^2\). Each of the other at most \(n^4\) pairs of actual pair vertices has a fixed nonzero difference of polynomial height and hence only \(O_P(1)\) scale-\(P\) prime divisors in the power-scale regime. Averaging by \(\#\mathcal P\gg P/\log P\) and using Markov gives (3) on the usual almost-all good bank, after absorbing the logarithm and subpowers.

For any native matched label \((\tau,w)\), including zero product if desired, its positive mass satisfies
\[
 N_{\tau,w}\le\sum_C f_C f_{C+\tau}\le\sum_C f_C^2
 \ll M^\eta(n^{-2}+P^{-1}).
\]
The entire pair mass is at most one. Thus
\[
 \sum_{\tau,w}N_{\tau,w}^2\ll M^\eta(n^{-2}+P^{-1}).
\tag{4}
\]
In particular at a fixed Fourier ratio, when \(P=n^{2-o(1)}\), the [native centered variance](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-a01-nonprincipal-native-variance.md) of this actual new measure is paid at \(n^{-2+o(1)}\), even with its axes and without the negative correction. This is not a claim about the old conditional measures, whose \(C\) is not their normalization row.

## 3. The real scalar lower enters at a different homogeneous quantity

Let \(\nu_p(t)\) be the exact signed Fourier coefficient of \(V_p\). Since \(\nu_p\) is supported on nonzero multiples of \(p\), one literal \(t\) appears in only \(O_P(1)\) bank members. If one averages \(V_p\) over \(J\) good primes, its lower on the actual band and exact Fourier orthogonality imply
\[
 \frac1J\sum_p\sum_{t\ne0}|\nu_p(t)|^2
 \ \gg\ J\, n^{-8}\int_{B_\lambda}|F|^8 .
\tag{5}
\]
The proof keeps real Fourier coefficients: \(\|\overline V\|_2^2\gg\lambda^8|B_\lambda|\asymp n^{-8}\int_{B_\lambda}|F|^8\), while divisibility plus Cauchy bound it by \(O(J^{-2})\sum_p\sum_t|\nu_p(t)|^2\). At fixed ratio and \(J=n^{2-o(1)}\), a super-fifth band forces scale \(n^{-1+\delta-o(1)}\) on this exact weighted carry collision functional.

The code of (4) has forgotten the literal t label. Existing [three-code Gram formula (18)](https://github.com/Su-long-ai/math/blob/7f497bbaddd890b7a6c35c2dc976d37006a74b2f/notes/a01-modular-three-code-dual-hyperbola.md) identifies the modular product energy of an input measure, and the principal-mode algebra identifies its nonprincipal part. Neither is the inequality transferring (5) to a nonprincipal lower of comparable **different** size \(n^{-2+\delta'}\). In particular the weights from (1) may not be substituted for the weights in another signed operator solely because both models preserve the same exact t. The literal equal-carry collision set of size/mass furnished by (5), partitioned by two arbitrary native coordinates, gives only the usual Cauchy lower divided by as many as \(p^2\) cells; it neither saves that factor nor subtracts the principal mass with the needed sign.

A bookkeeping countermodel makes the distinction concrete. Take the abstract, equally weighted list of \(N=n^2\) pair scores \(1,\dots,N\), not a list claimed to come from a true cubic root set. For every \(p\asymp N\) with \(N/3\le p\le N/2\), the \(p\)-conditional walk has a positive coefficient of constant order at the single **literal** carry \(p\) (each same-score residue row has two or three actual abstract scores, and a constant fraction of their normalized pairs differ by \(p\)). Nevertheless (2) puts its \(C\)-marginal at \(O(n^{-2})\) and its full modular product energy at the same scale. This remains true if one sets \(A=B=C\), for which all \(\tau\ne0\) products are nonzero and the \((\tau,w)\) statistic even concentrates on the graph \(w=\tau^2\). Thus no conclusion “large exact-carry collision forces super-target modular nonprincipal energy” follows from row normalization, atom caps, prime divisibility, or nonzero axes alone. This is an abstract obstruction to that inference, not a scalar cubic counterexample.

The benefit of the alternative row choice is a clean paid modal statistic in a genuinely rebuilt walk. To make it a proof one still needs a new arithmetic or signed comparison from the exact scalar lower (5) to some equally real norm of that walk. It does not replace the active old-weight frontier by itself.

A [finite exact regression](../experiments/check_support_same_sign_row_carry_vs_variance.js) illustrates the proxy (constant exact-carry coefficients and modular energy of order \(1/N\)). It is explicitly not a cubic input test.
