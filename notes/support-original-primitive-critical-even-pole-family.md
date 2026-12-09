# A large actual off-lag pole radical can be entirely even, at critical height and with pairwise gcd bounded

**Unrestricted cubic eighth moment OPEN.** This is a counterexample to a pointwise inference from pole-radical size or pairwise primitivity to an odd-prime contribution in the old quadratic diagnostic. It uses pure cubes, signed eight-distinct-root presentations, actual \(p\mid t\) with all original \(H',I\) values regular and nonzero there, \(M\asymp n^2\), and \(p\asymp n^{1+\eta}\). At the actual edge the entire reduced denominator radical of \(H'\) outside one fixed finite vocabulary and off \(t\) can exceed \(n^{1+\delta/2}\), yet every one of those primes has **even** valuation in \(H'I\). It does not construct hereditary excess, let alone disprove the scalar statement or any parity theorem making substantial additional global use of that excess.

## 1. A real two-parameter integer family

Use the exact original lag order
\[
  X=(a,b,y,v),\qquad Y=(A,B,Z,V),\qquad
  t=a^3-b^3-y^3+v^3=A^3-B^3-Z^3+V^3.
\]
Linearly in \((\alpha,\beta)\), take the eight actual raw coordinates, in this order, to have coefficient rows
\[
 \begin{pmatrix}
 4&-23\\ -17&-23\\ -23&22\\ -23&-17\\
 -23&4\\ -23&25\\ 22&-23\\ 25&-23
 \end{pmatrix}.                                                      \tag{1}
\]
Here is the structural integer identity behind this choice. The real equality \(9^3-2^3=16^3-15^3=721\) allows the two signed groups \((a,b,Z,V)=\alpha(9,2,15,16)\) and \((y,v,A,B)=\beta(15,2,9,16)\) to be independently scaled, with the correct opposite signs in the second group. Their net first raw signed sum is \(6(\alpha-\beta)\), and the second is \(46(\alpha^2-\beta^2)\). The common translation \(-23(\alpha+\beta)/3\) still gives total signed cube sum zero since \(3hS_2+3h^2S_1=0\) for this \(h\). Multiply all the translated coordinates by 3; this is exactly (1). In particular the true lag is the integer binary cubic
\[
    t(\alpha,\beta)=4977\alpha^3-43056\alpha^2\beta
                                  +46782\alpha\beta^2-15561\beta^3.    \tag{2}
\]
Its dehomogenization at \(\alpha=1\) is irreducible over \(\mathbb Q\): modulo 11 it has nonzero cubic leading coefficient and no root, as the residues at \(0,\ldots,10\) are \(5,6,7,10,6,8,7,5,4,6,2\). Thus the true \(t\) cannot vanish at any nonzero rational \((\alpha,\beta)\).

For positive coprime integers \(u,v_1\) set
\[
                   \alpha=13u^2-7v_1^2,\qquad \beta=-u^2+7v_1^2.
\]
Use the notation \(\ell=a-b,\ e=y-v,\ r=A-B,\ s=Z-V,\ G=a^3-b^3-A^3+B^3\). The two raw denominator gaps are immediately
\[
                  \ell-r=252u^2,\qquad e-s=252v_1^2.                  \tag{3}
\]
The literal rational \(H'=G(\ell e-rs)/[(\ell-r)(e-s)]\) and the actual original canonical \(I\) are unchanged from the project's usual chart. At \(u=0\) the normalized parameter pair is \((-7,7)\); at \(v_1=0\) it is \((13,-1)\). At both of these fixed limiting tuples the true \(t,\ell,e,G,\ell e-rs\) and \(I\) are all nonzero integers. This is a finite verification by (1); in particular the two off-lag poles are genuine, not an unreduced denominator trick. Outside the finite primes dividing these fixed nonzero values and 252, a prime \(q\mid u v_1\) hits exactly its own axis and has
\[
              v_q(H'I) =v_q(H')=-2v_q(u v_1)<0,\qquad
               q\nmid \ell e t G I .                              \tag{4}
\]
The full reduced denominator has no additional primes outside this same fixed vocabulary, since its unreduced denominator is given by (3). Thus the whole large surviving pole radical in this example, not just a separately selected small subset of it, is even for the old quadratic squareclass.

All 28 determinants of pairs of rows in (1) are nonzero. Moreover \(\gcd(\alpha,\beta)\) divides 84 since \(\alpha+\beta=12u^2\), \(\alpha+13\beta=84v_1^2\), and \((u,v_1)=1\). The gcd of every two actual raw coordinates in (1) is consequently bounded by an absolute constant, by the determinant identity. Choose a sufficiently large fixed \(K\) and restrict \(u\in[N,2N)\), \(v_1\in[KN,(K+1)N)\). The ratio \(\beta/\alpha\) is close to \(-1\) but never equal to it. The finitely many other real zero or signed-equality ratios of the linear forms are avoided by \(K\) large. In particular all eight actual roots are nonzero, signed-distinct, and of magnitude \(\asymp N^2\). This is a mixed-sign construction; no silently positive tail is invoked.

## 2. Growing original primes and a full real parameter grid

The nonconstant polynomial
\[
       P(W)=t(13-7W^2,-1+7W^2)
\]
has infinitely many prime divisors of its nonzero integer values (the elementary Schur argument: if there were only a finite list, replace \(W\) by \(b+P(b)L z\), where \(L\) is their product, so the integer polynomial \(P(b+P(b)Lz)/P(b)\) is unbounded and congruent to 1 at every prime on the list). Hence for arbitrarily large primes \(p\) choose a real residue \(w_0\) with \(P(w_0)\equiv0\bmod p\). Discard a finite fixed set of primes to ensure \(w_0\ne0\) and that both of \(13-7w_0^2,-1+7w_0^2\) are units: the corresponding nonzero limiting coefficients in (2) make any failures finite. The quotient \(\theta=\beta/\alpha\) in this residue is a root of the irreducible cubic \(t(1,\theta)\).

The complete old unit/private gates at \(p\) then follow after removing only finitely many \(p\)'s. Nonzero raw gap factors are linear in \(\theta\), and the determinant factor of \(I\) is a nonzero quadratic; none can vanish at a root of the rational irreducible cubic except at its finitely many bad resultant primes. The old \(C,G\), ordinary binary scores, and all possible signed cubic-score coincidences are cubic expressions; compare coefficients to see that none is proportional to \(t(1,\theta)\). This finite calculation is included in the regression. In particular this is actual original \(p\)-score injection on the displayed eight raw slots, not an assumption that every cubing map modulo \(p\) is injective. No distribution of Chebotarev primes or of prime divisors of the lag is claimed. The congruence \(p\mid t\) is precisely the one used to choose the native parameter.

Fix \(0<\eta<1/5\) and take \(N=\lfloor p^{1/(1+\eta)}\rfloor\). Impose \(v_1\equiv w_0u\bmod p\) in the box of §1. The determinant-\(p\) lattice \(\Lambda_p\) of this congruence has shortest vector \(\lambda_1\gg p^{1/6}\): for any nonzero integral \((u,v_1)\in\Lambda_p\) the binary sextic \(t(13u^2-7v_1^2,-u^2+7v_1^2)\) is a nonzero integer divisible by \(p\) and of absolute value \(O(\|(u,v_1)\|^6)\). The fact it is nonzero follows from (2) and the invertible map from \((u^2,v_1^2)\) to \((\alpha,\beta)\).

For completeness the elementary two-dimensional lattice count in this box is
\[
             N^2/p+O_K(N/\lambda_1+1).
\]
To see the error, use lines parallel to a primitive shortest vector; their perpendicular spacing is \(p/\lambda_1\). Summing the real cross-sectional lengths on these parallel equally spaced lines has Riemann-sum error \(O_K(N)\) by their bounded variation. Each actual line count differs from its length divided by \(\lambda_1\) by \(O(1)\), and there are \(O_K(1+N/\lambda_1)\) lines since \(p/\lambda_1\gg\lambda_1\). This also works on the box scaled by any \(d^{-1}\). Here \(N/\lambda_1=o(N^2/p)\) because \(\eta<1/5\).

Nonprimitive points are bounded by summing over \(2\le d\ll_K N/\lambda_1\) dividing both coordinates: \(d<p\) for large \(p\), so division gives the same lattice on the box scaled by \(1/d\). The upper count is
\[
       (N^2/p)\sum_{d\ge2}d^{-2}+O_K(N\log N/\lambda_1)= (N^2/p)(\zeta(2)-1+o(1)).
\]
Consequently \(\gg N^2/p\) coprime points remain. Fix \(\varepsilon>0\). The number of possible integers \(u\) in the interval possessing a square divisor \(d^2\) with \(d>N^{\eta+\varepsilon}\) is \(O(N^{1-\eta-\varepsilon}+\sqrt N)=o(N^2/p)\). The same holds for \(v_1\) by the same interval count. Each coordinate separately fixes the other modulo \(p\), with at most one actual possibility in the target interval (and \(w_0\ne0\)). Thus there are still coprime actual lattice points with no such square divisor in either coordinate. At any such point,
\[
       \operatorname{rad}(u v_1)=\operatorname{rad}(u)\operatorname{rad}(v_1)
                             \gg_K N^{\,2-4\eta-4\varepsilon}.
\]
Indeed if the largest square divisor is \(d^2\), then \(u/\operatorname{rad}(u)\le d^2\), and similarly for \(v_1\). Omitting the fixed finite bad primes changes the bound only by a constant factor.

Pad the eight actual raw roots to \(n=N\) with distinct primes less than \(p\), excluding any prime dividing those eight nonzero signed raw integers and any residue that would repeat either sign of a seen cubic value modulo \(p\). Only \(O(n+\log p)\) candidates are excluded from \(\gg p/\log p\) primes during this procedure, since every score/negative-score condition forbids at most a constant number of residues. Thus the whole padded palette has pairwise raw gcd bounded absolutely and signed native score injection. The original exact edge remains present with its actual assigned ordinary \(p\). Its height satisfies \(M\asymp n^2\). Given \(0<\delta<2\), choose \(\eta,\varepsilon>0\) small enough that
\[
                           2-4\eta-4\varepsilon>1+\delta/2 .
\]
The entire surviving off-lag pole radical on this actual edge is therefore larger than \(n^{1+\delta/2}\), and every factor in it has even valuation in the literal \(H'I\), by (4). None of those primes contributes to any quadratic specialization of its rational valuation word. This only eliminates a pointwise inference. In this explicit two-parameter family the early \(X\) can in fact read \(\alpha,\beta\) from its first two linear coordinates, then \(u^2,v_1^2\), so its pole names need not escape an arbitrary early vocabulary. A hereditary positive-excess argument could still use information absent from this family.

The [exact regression](https://github.com/Su-long-ai/math/blob/abb25bb7827ea96bf07d9676085e20d0936dc1ac/experiments/check_original_primitive_even_pole_family.js) checks the 28 nonzero determinants, the actual irreducibility and signed-score coefficient comparisons, the limiting pole gates and a physical finite old native \(p=607\) fixture with off-lag \(37,101,281\) all at true reduced pole depth two and \(I\) a unit at each. There is no statistical claim about that single fixture.
