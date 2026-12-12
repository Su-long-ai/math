# A signed square-difference mark and the whole cubic–square pencil

**Status: proved fourth-scale exact receivers and a supplementary same-real-lag modular transfer; the unrestricted eighth moment is OPEN.** The additional square reading uses the **alternating signed** squares of the actual raw chord shifts, not a replacement of the cubic scores or a new alphabet.

Let \(f(x)=a x^3+b x^2+c x+e\) be a fixed integral cubic and \(A\subset[1,M]\cap\mathbb Z\), \(n=|A|\). For every ordered true word \(P,Q\in A^4\) with equal integer score put
\[
 D_i=Q_i-P_i,\quad A_3=\sum_iD_i^3,\qquad B_{\boldsymbol\epsilon}=\sum_i\epsilon_iD_i^2,\quad \epsilon_i\in\{-1,1\}.
\]
Every fixed global line in the actual \((B_{\boldsymbol\epsilon},A_3)\) plane has at most \(Ln^4\) true words, where \(L=M^{o(1)}\) stands for arbitrarily small fixed powers with constants depending on \(f\). This includes a fixed value of \(B_{\boldsymbol\epsilon}\) alone and a fixed value of \(A_3+\lambda B_{\boldsymbol\epsilon}\) for arbitrary real slope \(\lambda\). The square sign pattern is fixed but arbitrary. This is an exact slice bound, not a bound on the full modular fibre.

## 1. One shared quadratic norm controls the two degenerate families

Write
\[
 F(\theta,\alpha)=\sum_{x\in A}e(\theta f(x)+\alpha x),\qquad
 H_S(\theta)=\int_{\mathbb T}|F(\theta,\alpha)|^4 e(-S\alpha)\,d\alpha,
 \qquad e(u)=e^{2\pi i u}.
\]
Certainly \(|H_S|\le H_0\). In \(H_0(\theta)\), the coefficient of \(e(\theta v)\) counts two raw pairs with equal true integer sum \(u\). Writing their raw differences \(r,r'\), this gives
\[
                  4v=(3au+2b)(r'^2-r^2).
\]
At \(v\ne0\), each of \(3au+2b,r'-r,r'+r\) is a nonzero divisor of \(4v\); hence the coefficient is at most \(L\). At \(v=0\), normally the two raw pairs are permutations, at cost \(O(n^2)\); if \(3au+2b=0\), that is one fixed \(u=O_f(1)\) and there are only \(O_f(1)\) positive roots. The total number of \(H_0\) words is at most \(n^3\) by their raw equality. Parseval proves
\[
          \int |H_S(\theta)|^2d\theta\le\int H_0(\theta)^2d\theta\ll Ln^4.       \tag{1}
\]

There is a second form of the same control. With \(K_h(\theta)=\sum_{y-x=h}e(\theta(f(y)-f(x)))\) over actual roots, \(\sum_h|K_h|^2=H_0\) by Parseval in the raw frequency \(\alpha\). Consequently
\[
                 \int\left|\sum_{h>0}K_h(\theta)^2\right|^2d\theta\ll Ln^4.    \tag{2}
\]
This does not make the summands disjoint or change the score equality.

## 2. Two complete chords and a same-sign tail

The identity
\[
 12a(f(y)-f(x))=D Z^2+3a^2D^3+(12ac-4b^2)D,\quad
 D=y-x,\quad Z=3a(x+y)+2b
\]
shows that, after two complete chords and two specified nonzero shifts of the same sign, there are at most \(L\) completions. The remaining midpoint labels solve a definite binary quadratic norm of polynomial height. At zero they are both zero; otherwise multiply by the first coefficient and use the principal ideal of the resulting element in an imaginary quadratic field, which divides the fixed nonzero integer norm. Ideal divisor counts and at most six units give \(L\), uniformly in the field. The fields need not be fixed.

At most two nonzero shifts cost \(Ln^4\) without any extra slice: choose the zero chords and, if there are two nonzero shifts, one complete nonzero chord. A fixed nonzero score difference determines the remaining shift up to divisors and then its midpoint up to a quadratic. A zero score difference with nonzero shift occurs only at bounded roots, by the fixed quadratic remaining after dividing by \(y-x\). A word with all nonzero shifts of the same sign also costs \(O_f(n^4)\) even if the cubic is not globally monotone: a score change of the opposite direction must involve bounded roots, and once the total is zero the absolute score change of every chord is bounded. A nonzero raw shift with bounded score change has bounded endpoints, because \(f\) is strictly monotone with divergent derivative on its positive tail. Zero chords remain free. These statements allow repetitions and also cover reversed leading sign.

For the remaining sign patterns leave any two same-sign nonzero shifts \(x,y\) as the tail. Fix the two other complete chords at cost \(n^4\). If the prescribed real line is tested by at most one distinct lattice pair of readings, choose its corresponding horizontal or vertical line as appropriate. Otherwise two actual lattice pairs determine rational coefficients of polynomial height. Below use a common positive denominator for all rational coefficients.

### A line \(A_3+\lambda B_{\boldsymbol\epsilon}=h\)

If the two tail square signs are opposite, the tail expression, up to interchanging \(x,y\), is
\[
            x^3+y^3+\lambda(x^2-y^2)
                      =(x+y)(x^2-xy+y^2+\lambda(x-y)).
\]
The known nonzero right side gives \(L\) choices by the divisor \(x+y\), then by a quadratic. At zero the last factor is a definite quadratic equation in \(x,y\), whose \(L\) bound follows by the same imaginary norm completion, with rational shift of the centre and polynomial-height constant. Since \(x,y\) are strictly same-sign, their sum is nonzero.

If the two tail signs agree, put \(\mu=\epsilon\lambda=d/b_0\), \(X=3b_0 x+d,\ Y=3b_0 y+d\). The tail equation becomes
\[
                  (X+Y)(X^2-XY+Y^2-3d^2)=K
\]
with known integer \(K\) of polynomial height. Nonzero \(K\) gives \(L\) choices as before; if \(K=0\), the definite norm factor still costs \(L\). The only unpaid case is \(X+Y=0\): the tail sum is \(x+y=-2\epsilon\lambda/3\), and the tail value is then the fixed central value of this binary score.

Take the union of the paid configurations over all possible same-sign tails. Thus an unpaid word has every permitted tail central, including the sign condition just derived. With three majority shifts and one minority shift, all majority tails have matching square signs and the same fixed sum. The three majority shifts are therefore individually fixed, and the last shift is one of at most three roots of its remaining cubic. Such a word costs at most \(O(n^4)\) by choosing the four initial endpoints. With three nonzero shifts of both signs there is only one same-sign tail. Its sum and contribution are fixed; the opposite shift is one of at most three roots of a specified cubic. Choose its complete chord and the zero chord at cost \(O(n^2)\), and choose one tail shift in \(A-A\) (at most \(n^2\)) to recover the other. The definite midpoint bound finishes this case.

With two positive and two negative shifts, the positive and negative tails must both be central. This is impossible unless their signs \(\epsilon\) are opposite and their raw sums are \(S,-S\) with fixed \(S=2|\lambda|/3>0\) an integer. Reverse the two negative chords; both complete blocks then have total raw shift \(S\), and the original conservation law is exact equality of their score increments. This stock is bounded by \(\int |H_S|^2\), so (1) pays it at fourth scale. This handles the actual central-value exception, not merely a generic noncentral case.

### A vertical line \(B_{\boldsymbol\epsilon}=h\)

On a same-sign tail with equal square signs use a definite sum of squares; with opposite square signs use \((x+y)(x-y)=\mathrm{known}\). The only unpaid tail has opposite square signs and \(x=y\), so it contributes zero to the signed square reading. Three majority shifts always contain a tail with equal square signs. For three nonzero shifts of both signs the sole unpaid tail leaves one opposite shift determined up to two choices by \(h\); the preceding zero-chord prefix count still applies. In the \(2+2\) split, both unpaid tails have equal raw shifts in their respective pair: \(d,d\) on the positive block and \(-h',-h'\) on the negative block with \(d,h'>0\). Reverse the negative pair. Equality of the two positive score increments is counted by the left side of (2), including all possible \(d,h'\). This proves the vertical line bound without assuming uniform distribution of step lengths.

## 3. Simultaneously supplied genuine signed modular readings

Use \(\boldsymbol\epsilon=(+,-,+,-)\) and write \(B_2=B_{\boldsymbol\epsilon}\). Define
\[
 C(\theta;\alpha,\beta)=
    \sum_{x,y\in A} e\!\left(\theta(f(y)-f(x))+\alpha(y-x)^3+\beta(y-x)^2\right),
 \quad
 K_d(\alpha,\beta)=
    \int|C(\theta;\alpha,\beta)|^2|C(\theta+d;\alpha,\beta)|^2\,d\theta .
\]
The function \(K_d\) is nonnegative for every pair of real frequencies, and \(K_d(0,0)=H(d)\) for the original real \(H(d)=\int |F(\theta,0)|^4 |F(\theta+d,0)|^4 d\theta\). In a conjugated chord reverse its actual endpoints; this keeps the cubic phase coefficient positive and reverses the square phase coefficient. Expansion gives, on *the original actual words*,
\[
 K_d(\alpha,\beta)
   =\sum_{\sum_i\Delta f_i=0}
          e(dv+\alpha A_3+\beta B_2),\qquad
 v=\Delta f_3+\Delta f_4,\quad \Delta f_i=f(Q_i)-f(P_i).
\]
In particular \(C\) is **not** assumed real for \(\beta\ne0\); the modulus squares are essential.

For any prescribed integers \(u,w\) not both zero, averaging \(K_d(ju/p,jw/p)\), \(j\bmod p\), yields at least \(H(d)/p\) on the same real phase and true words with \(p\mid uA_3+wB_2\). The exact zero term is \(O(Ln^4)\) by §2 whenever the pencil coefficients have polynomial height (the exact bound itself permits arbitrary real coefficients). Independently averaging \(\alpha\) over \(j/p\) and \(\beta\) over \(k/q\) gives at least \(H(d)/(pq)\) on the two actual simultaneous marks \(p\mid A_3,\ q\mid B_2\); the argument even allows \(p=q\). This is not a claim of saving either factor in the averaging cost, nor of concentration of the resulting nonzero quotient values. If needed the marginal exact selves are paid independently by \(Ln^4\), so both nonzero integer readings remain on winners when \(pq\ll H(d)/(Ln^4)\). This adds an even reading to the [pure cubic signed transfer](../checkpoints/original-exact-chord-curves.md), not the old native matched score reading.

A two-dimensional bank of independent moduli with \(pq\asymp n\) has the same formal \(H(d)/n\) cost as one balanced modulus. The two readings are nevertheless different native cells, and their joint congruences alone do not furnish a genuine small early \(\lambda\) menu. The next falsifiable test is whether a prescribed dense collection of actual phase slopes yields an economical account for the nonzero two-dimensional quotient, rather than simply replacing one long cell by two shorter long cells.

[Pencil calibration #49036877729 / job 150833728044](https://github.com/Su-long-ai/math/actions/runs/49036877729/job/150833728044) passed at `9720c1bf`, including an eight-distinct central-value fixture for each of three cubic scores and the modular Fourier tests.

## 4. On a positively supplied sign pattern, every bounded-degree plane curve is inexpensive

For the alternating square signs, restrict the actual word to \(D_1,D_4>0\) and \(D_2,D_3<0\), with all four shifts nonzero. On this restricted stock **every fixed algebraic curve** of bounded degree \(d_0\) in the actual \((B_2,A_3)\) plane costs \(L_{d_0} n^4\), not only every line. Moreover this very sign pattern carries a signed modular transfer from the original \(H(d)\).

Factor the plane curve over \(\mathbb C\). A line was already proved above. If a degree \(r\ge2\) irreducible component contains at most \(r^2\) distinct observed integer points, just use the fixed-value bound for each point. Otherwise its defining polynomial \(G\) can be taken with polynomial-height integer coefficients. Indeed the integer point evaluations on all degree-\(\le r\) monomials have a one-dimensional kernel: a second independent polynomial would violate Bézout. Maximal minors then give the desired coefficients. This replacement is for the whole component and not just for one selected prefix.

Each same-sign block now has **opposite square signs**. Write its two shifts as \(x,y\), its raw sum as \(z=x+y\ne0\), and its own two readings as \(b=\pm(x^2-y^2)\), \(k=x^3+y^3\). Both \(b,k\) are divisible by \(z\), and
\[
                        k=\frac{z^3}{4}+\frac{3b^2}{4z}.                  \tag{3}
\]
Fix the two complete chords of the other block, with prefix readings \(s=(s_2,s_3)\). If \(G(s)\ne0\), the total \(s+(b,k)\) on the curve implies \(z\mid G(s)\). There are \(L_{d_0}\) possible nonzero \(z\). For each, (3) defines a translated parabola in the two **total** readings; Bézout gives \(O_{d_0}(1)\) intersections unless \(G\) is that parabola. The values \(z,b\) recover \(x,y\) up to the already chosen sign order, and the definite midpoint decoder finishes. The cost is \(L_{d_0}n^4\).

The coincident-parabola exception is also inexpensive. Its quadratic, linear and constant coefficients determine \(z,s_2,s_3\): the coefficient of the quadratic term is \(3/(4z)\), the abscissa of the vertex is \(s_2\), and its ordinate is \(s_3+z^3/4\). Here \(s_3\ne0\) because the prefix itself is a same-sign block of nonzero shifts. The fixed sum of two prefix cubes determines both prefix shifts up to a divisor loss. They admit at most \(n^2\) complete prefix chords. One tail shift in \(A-A\) (at most \(n^2\)) determines the other by the fixed \(z\), and the midpoint norm completes the count. In particular no estimate for a whole unconstrained parabola is being used.

Discard the words just paid whenever either choice of prefix gives \(G(s)\ne0\). For the rest the two block vectors \(s,t\) satisfy \(G(s)=G(t)=G(s+t)=0\). At fixed complete prefix, \(s\ne0\). An irreducible nonlinear plane curve shares no component with its translate by \(s\): otherwise the polynomial would be invariant under every integer multiple of \(s\), hence every complex multiple, and it would contain a line. Bézout gives only boundedly many \(t=(b,k)\). For each, \(z^4-4kz+3b^2=0\) permits only four values of \(z\). Apply the definite midpoint decoder once again. This proves the asserted nonlinear bound with no excluded \(B_2=0\) or diagonal curve exceptions on this sign pattern.

To see the same sign-restricted stock in the actual signed signal, denote by \(C_+\), \(C_-\) the previous \(C\) restricted to positive and negative raw shifts respectively. Use
\[
 K_d^{+-}(\alpha,\beta)=
          \int |C_+(\theta;\alpha,\beta)|^2
                |C_-(\theta+d;\alpha,\beta)|^2\,d\theta .
\]
After reversing the conjugated chords, the shifts are exactly of the required signs and the phase remains \(e(dv+\alpha A_3+\beta B_2)\), on the true original words. At zero extra frequencies, \(|C_+|=|C_-|\ge (|F(\theta,0)|^2-n)_+/2\). On the locus where both \(|F|^2\)'s exceed \(2n\) this yields a constant multiple of the original \(H(d)\) integrand, while the discarded part contributes at most \(8n^2 T_4\ll Ln^4\) by the ordinary binary divisor bound. Hence
\[
                  K_d^{+-}(0,0)\ge c\,H(d)-O(Ln^4)
\]
with an absolute \(c>0\), independent of the real shift. The averages from §3 apply to this same positivity. No proof that the *nonlinear* equation holds modulo a modulus follows from this positivity; it supplies the linear / simultaneous coordinate marks, while the exact nonlinear upper concerns the shared underlying sign pattern.
