# The CP94 same-record companion has a canonical exact multiplicative lift too

This is a narrow arithmetic clarification of [C01's CP94-B arithmetic split, §7](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-cp94-companion-dispersion-arithmetic-split.md), using exactly the phase defined in [its CP94 retained rank witness](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-cp94-companion-complete-generic-rank.md). The companion phase spread on the stipulated **same ordered physical pair** of records has an actual rational lift in both coordinates. This does **not** contradict the independent-left/right polarization obstruction or turn modular equality into exact equality. The main scalar eighth remains open.

## Exact CP94 arithmetic before any finite-field reduction

For one fixed oriented source chord \(e=(x,y)\) and target chord \(d=(a,b)\), put \(j=x-y,r=a-b\),
\[
 Q(u,v)=u^2+uv+v^2+\kappa,\quad
 G(e)=f(x)-f(y)=jQ(x,y),\quad
 N_{\rm cof}=jQ(a,b)-rQ(x,y),
\]
\[
 B=(a-x)Q(b,y)-(b-y)Q(a,x),\quad U=f(a)-f(x).
\]
On the common live chart, the genuine C01 rank-witness phase uses
\[
 \lambda=Q(a,b)/Q(x,y)-r/j = N_{\rm cof}/G(e),
 \qquad
 \mu=Q(b,y)/Q(a,x)-(b-y)/(a-x) = B/U .
\]
These hold already for the original integer inputs as identities of rational functions. Thus the actual one-port multiplicative label is
\[
 \nu(e,d)=\lambda/\mu=\varphi(e,d)/G(e),\qquad
 \varphi(e,d)=U N_{\rm cof}/B .
 \tag{1}
\]
In particular the \(G(e)\) factor is an exact source unit on this chart, not an arbitrary representative of a finite-field mode.

Fix both actual center chords \(e_0,e_1\) in the relevant CP94 port, and take the two actual target chords \(d_0,d_1\) in the same ordered translated pair as in CP94. It follows from (1), **before reducing anything modulo \(q\)**, that
\[
 c_\times^{\mathbf Q}
 =\frac{\nu(e_1,d_1)\nu(e_0,d_0)}{\nu(e_0,d_1)\nu(e_1,d_0)}
 =\frac{\varphi(e_1,d_1)\varphi(e_0,d_0)}{\varphi(e_0,d_1)\varphi(e_1,d_0)} .
 \tag{2}
\]
Both exact source score factors cancel. The field \(c_\times\) in the cited companion-complete rank witness is exactly the reduction of (2) at its genuinely live \(q\). Since all displayed factors are \(q\)-units, clearing numerator/denominator or evaluating the literal phase first gives the same native label. Bounded-degree input and polynomially bounded true integer roots give numerator and denominator of size \(M^{O(1)}\). Formula (2) is rational on the physical raw states. If a factor-pair chart reconstructs raw roots using finite signed algebraic branches, that parametrized version is algebraic over the base chart and rational on each raw-root cover; do not claim it is rational in the base coordinates without checking their inversion.

## What genuinely lifts and what does not

On the same physical CP94-B companion-dispersed set, distinct residues in \(C_\times\) give distinct exact rational values of (2). Thus the multiplicative branch has at least \(K^{\delta/2-o(1)}\) distinct exact values as well (with the source's actual exponent), and equally an exact bounded-height rational expression on which a future arithmetic fibre theorem can operate. This is not a claim that an \(r_\times\bmod q\) fibre is an exact rational fibre. If two complete physical records are fixed first and the two exact values from (2) differ, a collision of their native values forces the measuring prime to divide the nonzero integer cross numerator; with polynomial height this gives \(M^{o(1)}\) eligible primes in the usual large bank. To sum that over pivots one still needs the actual conditional bound for how many pivot states carry each prime; the existing single-\(q\) CP94-B hypothesis alone supplies no such extra bank.

The [C01 no-transfer proof](https://github.com/Su-long-ai/math/blob/988c7262f38643256e25993e94ddd31ca1d6afda/checkpoints/c01-cp94-companion-no-transfer-sharpness.md) is untouched. The same ordered pair on one port was essential in (2); the already polarized walk reads independent actual leaves and may never read that label. Exactness here changes which unpolarized physical arithmetic approaches are lawful, not which spectral matrix entries exist. Neither a new positive centered lower nor a norm-saving transfer is asserted.

[Exact rational replay](../experiments/check_support_cp94_exact_companion_holonomy.py) specializes the two ports of the actual \(q=107\) retained-rank witness. Reducing its exact lift yields \((52,53)\) and \((16,89)\) including the two genuine additive labels. These witness representatives are used only to verify phase algebra and reduction, not to claim they have the same exact fixed-level integers as a hard physical input. The regression also checks the identity with a non-pure depression.
