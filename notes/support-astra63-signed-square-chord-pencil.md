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

[Sign-restricted calibration #49037023118 / job 150834196143](https://github.com/Su-long-ai/math/actions/runs/49037023118/job/150834196143) passed at `6d748f66`, including 14,100 strict sign-aligned original words and the same actual score phase at pure and two nonpure scores.

## 5. The linear raw reading and two independently adaptive square slopes

Put \(A_1=\sum_iD_i\). The exact global pencil proof extends to
\[
 A_3+\lambda B_{\boldsymbol\epsilon}+\nu A_1=h,\qquad
 B_{\boldsymbol\epsilon}+\nu A_1=h,
\]
with arbitrary fixed real coefficients, still at \(Ln^4\). For the first, the same-sign tail with opposite square signs now has the factor \(x+y\) times \(x^2-xy+y^2+\lambda(x-y)+\nu\). With equal square signs the depressed binary sum acquires only the same fixed linear term in both variables; it still factors off the centred sum, with exactly the same fixed central raw sum. All exceptional sign cases from §2 are unchanged. For the second equation, same square signs give a translated definite norm, and opposite square signs give
\((x+y)(\epsilon(x-y)+\nu)\). The only unpaid case has fixed step gap \(x-y=-\epsilon\nu\). Two surviving same-sign pairs are then bounded by (1), since for any fixed gap \(h_0\)
\[
       \left|\sum_{d>0,\ d+h_0>0}K_d K_{d+h_0}\right|
       \le \sum_d|K_d|^2=H_0
\]
by Cauchy. Three nonzero shifts leave the opposite shift fixed up to the roots of a quadratic. The excluded pure \(A_1\) mark has no fourth-scale claim here. Positivity continues to hold with any third real coefficient \(\gamma D\) in \(C\) or in \(C_\pm\); after conjugation the \(\gamma\) term remains odd on the physical chord.

There is also a source-adaptive version, after the four **true** source roots in the positive, monotone inflection coordinates of [the compact common-curve proof](support-astra63-early-true-secant.md). Pair the four slots into two chosen pairs and permit independent real slopes \(\lambda_P,\mu_P\) and any affine function \(h_P\) of the four target raws. The acceptance test is
\[
 A_3+\lambda_P(D_1^2-D_2^2)+\mu_P(D_3^2-D_4^2)=h_P(Q).
\]
A menu of \(J\) tests after \(P\) has total count
\[
             O_f(T^{7/8})+LJ\big(n^4+n^{5/2}\sqrt T\big).             \tag{4}
\]
If each tested leading quadric is positive definite, replace \(n^{5/2}\) here by \(n^2\min(\sqrt n,M^{1/8})\). The finite number of slot pairings is harmless. To prove this, rationalize the affine coefficients and the two slopes by solving the consistent linear system on the actual observations. If the leading quadratic has strictly positive coefficients, retain them in this rationalization, using density of rational points in a rational affine space and openness of strict positivity. The source diagonal top in the sign convention of §1 of that proof is
\[
              w_P=3P-(\lambda_P,-\lambda_P,\mu_P,-\mu_P).
\]
Even without coefficientwise positivity, \(\sum_i (w_P)_i=3\sum_iP_i>0\). This suffices to exclude the two equal-coordinate pairs in the square-class argument there: the two group coefficient sums would both have to vanish. Consequently two nonproportional source tops still have common target dimension at most one. Use the coordinate \(O(n)\) bound, or the sharper compact bound when definite.

Proportional source tops are not discarded wholesale. For a fixed \(P\), such an \(R\) has \(R=cP+(u,-u,v,-v)\) with \(c>0\), and the common integer score \(z>0\) gives, writing \(S=(u,-u,v,-v)\),
\[
        z=c\left(c^2\sum_iP_i^3+3c\sum_iP_i^2S_i
                              +3\sum_iP_iS_i^2+\kappa\sum_i P_i\right).
\]
The common denominator of \(c,u,v\) divides the fixed positive integer \(P_1+P_2\), by summing the first pair and recovering \(u,v\). After clearing its cube, the numerator of \(c\) divides the fixed nonzero right side. At each of the \(L\) possible \(c\)'s, the remaining equation in \(u,v\) is a definite quadratic with positive top \(P_1+P_2,\ P_3+P_4\) after removing a nonzero common scalar. Completion to a quadratic norm gives \(L\) possible \(R\)'s. Their potentially full common target codegrees still contribute at most \(L r_z^2\) to the squared incidence sum in a bin of size \(r_z\). Sum as in the compact common-curve note. This is a true adaptive receiver, not something supplied by the modular averaging.

## 6. Arbitrary fixed algebraic surfaces in the three genuine readings

On the same strictly signed stock of §4, every fixed polynomial
\(G(A_1,B_2,A_3)=0\) of bounded total degree with no vertical plane \(A_1=c\) as a component costs \(L_{d_0}n^4\). First take integer coefficients of polynomial height. The claim and its proof also cover arbitrary real or complex coefficients: the space of degree-\(\le d_0\) polynomials vanishing on all observed integer points has a rational basis of polynomial height by a maximal-minor construction. In the expansion of \(G\) in \(B_2,A_3\), the coefficient polynomials in \(A_1\) have no common root. Some fixed bounded integer combinations of them have nonzero resultant, using one nonzero coefficient polynomial and a linear combination avoiding its finitely many complex roots. Impose the attained degrees as linear degree caps for these two combinations. The resultant is still a nonzero polynomial on the resulting rational linear space, as witnessed by the original \(G\). Evaluating it at a sufficiently large bounded integer grid of coefficients in the rational basis gives a rational witness with nonzero resultant and polynomial height. It vanishes on the original points and has no vertical plane. Clearing denominators proves the reduction; the constants may depend on the degree bound.

Write \(X=A_1,Y=B_2,Z=A_3\). Each of the two same-sign blocks lies on the cubic-reading surface
\[
                  \mathcal S:\quad 4 X Z-X^4-3Y^2=0,\qquad X\ne0.
\]
It is irreducible (primitive and linear in \(Z\) over the fraction field of \(X,Y\)). If \(G\) contains this surface, first account for it and divide it out. For two blocks with raw sums \(z_1,z_2\) and signed step gaps \(d_1,d_2\) (the square reading is \(z_i d_i\)), the total satisfies
\[
        4XZ-X^4-3Y^2=3z_1z_2\big((d_1-d_2)^2-(z_1+z_2)^2\big).
\]
Its vanishing therefore means that one raw shift from the positive block and a raw shift from the negative block are exactly opposite. Freeze the other two complete chords. The opposite shifts \(u,-u\) then give a score difference equal to \(u(Z_1-Z_2)(Z_1+Z_2)/(12a)\) using the midpoint labels of §2. A nonzero fixed score difference is priced by three divisors and unique recovery. If it is zero, there are at most \(Ln^2\) choices of the other two chords (ordinary binary score energy), and one complete opposite chord fixes the other up to the sign \(Z_1=\pm Z_2\), at cost \(O(n^2)\). Thus the entire \(\mathcal S\) stock is \(Ln^4\).

Now fix two complete prefix chords in one sign block, with true vector \(s\) on \(\mathcal S\). If \(G(s)\ne0\), the other block's nonzero raw sum \(z\) divides all three of its coordinates, so \(z\mid G(s)\). For each such \(z\), the translated tail is the parabola in the plane \(X=s_1+z\) with \(Z=s_3+z^3/4+3(Y-s_2)^2/(4z)\). Unless it is contained in \(G\), intersection bounds the other variable by the degree of \(G\) and the definite midpoint norm finishes this count at \(L_{d_0}n^4\).

### Contained parabolas: an actual small degree graph, not a guessed root set

The equations that all the coefficients of the parabola substitution vanish are algebraic of bounded degree in the two prefix shifts \(x,y\) and tail raw sum \(z\), after clearing fixed denominators. Work off \(z(x+y)=0\). For each **total** first moment \(X\), at most \(O_{d_0}(1)\) parabolas can be contained, since the polynomial \(G(X,Y,Z)\) is not identically zero and each parabola is an irreducible factor. Each parabola determines \(z,s_1,s_2,s_3\) uniquely, hence its pair of prefix shifts up to bounded order. The exceptional parameter loci have dimension at most one and bounded degree (standard affine fibre dimension and Bézout). Components with \(x,y\) both constant cost \(Ln^4\) by taking any two complete target chords and using the two fixed same-sign prefix shifts in the definite midpoint norm. The number of components is bounded.

On a remaining curve where both \(x\) and \(y\) vary, all coordinate projections to a nonconstant coordinate have fibres of bounded size. Project to the actual pairs \((x,y)\); the number of possible \(z\)'s for any one pair is bounded. Enlarge the tail to all physical roots with that one raw sum. Its generating function is \(H_z(\theta)\) or \(H_{-z}(\theta)\) according to orientation, either bounded by \(H_0\). The prefix amplitude summed in absolute value is
\(\sum_{(x,y)}|K_x K_y|\ll_{d_0} H_0\) by Cauchy and the bounded degrees of the two projections. Equation (1) pays the enlarged true score-matching count.

On an axis component, fix the one constant step \(u\ne0\); denote the other step by \(y\). The bound \(\|K_u\|_{L^4}\le L n^{1/2}\) follows from the ordinary definite binary representation bound for the true quadratic \(f(x+u)-f(x)\) in \(x\), since \(u\ne0\). Completing the two squares gives an imaginary quadratic norm of polynomial height; a pair of zero midpoints has at most one solution. If \(z\) is constant on this component, the prefix is \(K_u C_Y\), where \(C_Y=\sum_{y\in Y}K_y\) over the actual selected steps (drop tail restrictions beyond their raw sum). Then
\[
 \|K_u C_Y\|_{L^2}\le \|K_u\|_{L^4}\|C_Y\|_{L^4}\ll Ln^2,
 \qquad \|H_z\|_2\ll Ln^2.
\]
The first inequality uses the genuine nonnegative counting expansion \(\|C_Y\|_4^4\le T\ll Ln^6\). The elementary last scalar bound follows from \(T_4\ll Ln^2\) and \(|F|\le n\). If both \(y,z\) vary, their exceptional relation has bounded degree over each coordinate. Pointwise Cauchy bounds the enlarged amplitude by \(O_{d_0}(|K_u|\sqrt{H_0}\sqrt{\mathcal J})\), where
\[
                \mathcal J(\theta)=\sum_z |H_z(\theta)|^2
                                     =\int |F(\theta,\alpha)|^8\,d\alpha .
\]
One has \(\int\mathcal J\ll Ln^5\), since the joint sixth moment is \(Ln^3\) and \(|F|\le n\). Here the sixth moment uses [Bourgain–Demeter, Annals 182 (2015), Theorem 1.1](https://annals.math.princeton.edu/2015/182-1/p09): for each integer power-of-two shell \(x\in[H,2H)\) away from the finitely many inflection roots, the normalized planar arc \((x/H,f(x)/H^3)\) has uniform nonzero curvature. On balls of radius \(H^2\), use its discrete \(\ell^2 L^6\) estimate with \(O(1)\) integer roots per cap of length \(H^{-1}\) (point masses follow by approximation). Tile a square of side \(H^3\) by such balls. The physical periods after rescaling are \(H,H^3\), and this square covers whole periods in both coordinates. The normalized sixth moment is therefore \(\ll L |A\cap[H,2H)|^3\). Sum the finitely many dyads by the triangle inequality in \(L^6\), paying logarithms; the bounded remaining roots are harmless. Thus Hölder gives
\[
   \int |K_u|\sqrt{H_0}\sqrt{\mathcal J}
     \le \|K_u\|_4\|\sqrt{H_0}\|_4\|\sqrt{\mathcal J}\|_2
     \ll L n^{1/2}n\,n^{5/2}=Ln^4.
\]
This proves the theorem for the exceptional parabolas with \(G(s)\ne0\), including varying raw sums. It is important not to use the one-variable eighth moment in place of the joint sixth moment in this step.

### The case where both prefixes already lie on the tested surface

After pricing either choice of sign-block prefix with \(G(s)\ne0\), both blocks belong to \(G\cap\mathcal S\). Since the component \(\mathcal S\) was paid and removed, this forces each pair of shifts onto a bounded-degree algebraic curve. One may see the curve directly by substituting the polynomial map
\((x,y)\mapsto(x+y,\pm(x^2-y^2),x^3+y^3)\); the substitution is not identically zero because this map is dominant onto \(\mathcal S\). For nonaxis components the Cauchy bound \(\sum|K_xK_y|\ll H_0\) gives an \(Ln^2\) \(L^2\) bound. Axis components have the fixed-step amplitude \(K_u C_Y\), with the same \(Ln^2\) \(L^2\) bound proved above. Multiplying the two enlarged blocks and using the true score equality by orthogonality proves the remaining \(Ln^4\) estimate. Restrictions were dropped only for upper bounds in positive integer solution counts, not in claimed signed modular lowers.

Thus the same sign-sorted \(K_d^{+-}\) that gives positive linear-coordinate modular transfers supports exact fourth-scale rejection of every fixed bounded-degree surface other than components that are planes \(A_1=c\). No positivity for a general nonlinear modular surface is claimed. Supplying an exact surface (or lifting a large signed marked substock to a genuinely small such surface menu) is still not proved.

[Three-reading surface calibration #49037378562 / job 150835371925](https://github.com/Su-long-ai/math/actions/runs/49037378562/job/150835371925) passed at `45d38369`: 337,427 actual equal-score words including 14,100 strict sign-aligned words, 3,072 exact varying-sum axis parabola checks, and three genuine proportional-top source pairs in the pure/nonpure scores. The maximum checked Fourier averaging residual was `3.77e-9`; these finite checks do not replace the absolute bound or prove an unrestricted moment estimate.


## 7. Every higher polynomial chord reading, and pairs of different degrees

The strictly signed supplier is not tied to the first three moments. For any fixed integer polynomial \(\phi\), put
\[
 W_\phi=\phi(D_1)-\phi(-D_2)+\phi(D_3)-\phi(-D_4).
\]
Use the same \(\alpha\phi(D)\) phase in each \(C_+\), \(C_-\), with physical frequency \(\theta f\) as before. Reversing the conjugated chords gives exactly \(W_\phi\) on the original strict sign pattern; zero extra phase and the lower from §4 are unchanged. This allows any finite list of these signed readings with independent Fourier coefficients, or an arbitrary fixed linear combination as a single coefficient.

For every fixed nonaffine \(\phi\), every prescribed exact integer \(W_\phi=h\) costs \(Ln^4\) on that strict sign pattern. Indeed the two chords of each same-sign block contribute \(\phi(x)-\phi(-y)\) with an ordering of the signed shifts \(x,y\); write \(z=x+y\ne0\). This is \(\phi(x)-\phi(x-z)\), an integer multiple of \(z\), and for fixed \(z\) it is a nonconstant polynomial in \(x\) of degree precisely \(\deg\phi-1\). Freeze the other block's two complete chords. If the remaining required scalar is nonzero, divisor choices of \(z\), boundedly many roots in \(x\), and the definite midpoint norm pay this case by \(Ln^4\).

In the only other case the two actual step pairs obey \(\phi(x)-\phi(-y)=0\) and \(\phi(x')-\phi(-y')=h\). Both projections of each pair curve have uniformly bounded fibres by the degree of \(\phi\). Thus each enlarged phase amplitude in absolute value is at most \(O_\phi(H_0)\) by Cauchy on the two step projections. The integral of the product bounds these true score-matched words by \(Ln^4\). This covers arbitrary odd powers and alternating even powers, including their mixtures; it does not give this upper for a purely affine \(\phi\).

There is an analogous pair-coordinate result. Let \(\phi,\psi\) be fixed nonconstant integer polynomials of **different** degrees. Every fixed bounded-degree plane curve \(G(W_\phi,W_\psi)=0\) costs \(Ln^4\) on the strict sign pattern, except for vertical components fixing the affine reading when one of the two polynomials is affine. For a complex curve, factor it and either price boundedly many actually observed points by one nonaffine reading, or rationalize the defining polynomial by the observation/Bézout argument of §4.

With two complete prefix chords and their observed vector \(s\), the other block at a fixed raw sum \(z\ne0\) draws the translated polynomial curve
\[
 s+\Gamma_z(t),\qquad
 \Gamma_z(t)=(\phi(t)-\phi(t-z),\ \psi(t)-\psi(t-z)).
\]
Both coordinates of \(\Gamma_z\) are divisible by \(z\) at integer shifts. If \(G(s)\ne0\), \(z\mid G(s)\), and the pulled-back polynomial in \(t\) has boundedly many roots unless the entire translated curve is contained. When either polynomial is affine, these parameter curves are exactly lines fixing the affine coordinate, which were excluded.

When both are nonaffine, put \(m=\deg\phi-1,\ n'=\deg\psi-1\), and let \(a_m,b_{n'}\) be \((m+1)\) and \((n'+1)\) times their respective leading coefficients. The shifted curves are nonlinear, since their two coordinate degrees \(m,n'\) differ. At their unique branch at infinity the ratio of the \(m\)-th power of the second coordinate to the \(n'\)-th power of the first has limiting value
\[
                         \frac{b_{n'}^{\,m}}{a_m^{\,n'}}z^{\,m-n'}.
\]
This is independent of any translation \(s\). For uniqueness of the branch, the nonconstant polynomial parametrization extends to the projective normalization (a complete curve); the only pole of either coordinate in the parameter line is infinity, so there is only one normalization point of the image with a coordinate pole. Thus a fixed irreducible \(G\) can contain such translated curves at only boundedly many \(z\)'s; for each \(z\) there is at most one translation, or the same irreducible nonlinear curve would be invariant under a nonzero translation. These exceptional prefixes satisfy a fixed scalar difference in the two shifts (with bounded projections), while the enlarged other block has raw sum \(z\) and amplitude \(|H_z|\le H_0\). Equation (1) prices all of them at \(Ln^4\).

After applying this argument for either choice of the sign-block prefix, the uncharged case has both block vectors on \(G=0\). The polynomial map \((x,y)\mapsto (\phi(x)-\phi(-y),\psi(x)-\psi(-y))\) is dominant: its Jacobian is not identically zero because the degrees of \(\phi'\) and \(\psi'\) differ. Therefore each step pair lies on a bounded-degree plane curve. Use the \(H_0\) bound for nonaxis components and the \(L^2\) bound \(\|K_u C_Y\|_2\ll Ln^2\) from §6 for a component with one fixed step \(u\ne0\). The phases of the two blocks match in the true score equality, so Cauchy and the \(L^2\) bounds finish. This requires neither any arithmetic secant supplier nor any positivity assertion for an arbitrary nonlinear modular polynomial.

The same pair theorem also applies when the degrees are initially equal but \(\phi,\psi\) are linearly independent modulo constants. Subtract a rational multiple of one from the other to cancel the leading term, then clear denominators. This is an invertible rational change of the two actual readings. If the resulting lower-degree polynomial is affine, the excluded lines are exactly those fixing that affine combination.

[Higher-reading calibration #49038498410 / job 150838980994](https://github.com/Su-long-ai/math/actions/runs/49038498410/job/150838980994) passed at `b0ff7a66` on 14,100 true sign-aligned words, with exact integer step-sum divisibility at degrees four and seven and the original signed Fourier averaging error below `6e-12`.


### Rational masks with a single pole, or a reciprocal polynomial

The same statement holds for a fixed nonconstant \(\phi(t)=1/g(t)\), with \(g\) an integer polynomial, after excluding the poles. For fixed nonzero rational tail difference \(c/d\), put \(X=g(x),Y=g(-y)\). Then \(d(Y-X)=cXY\), so
\[
                          (cX-d)(cY+d)=-d^2 .
\]
The denominator \(d\) has polynomial height (it is a difference of finitely many actual evaluated fractions), and integer divisors recover \(X,Y\) and then the shifts up to bounded degree. For the zero tail and the corresponding fixed prefix rational reading, both step projections again have bounded fibres because \(\phi\) is nonconstant. Use the \(H_0^2\) argument.

It also holds for any nonconstant fixed shifted Laurent polynomial \(\phi(t)=\sum_{j=-k}^{\ell}a_j(t-a)^j\) with \(k\ge1\), \(a_{-k}\ne0\), rational \(a\), and no actual evaluation at the pole. Clear fixed rational denominators and write the two shifted integer inputs as \(g u,g v\) with \(g>0\), coprime nonzero signed integers \(u,v\). Multiply the prescribed difference \(c/d\ne0\) by \(dg^ku^kv^k\). Modulo \(u\) only the lowest negative-power term on its respective side survives, giving \(u\mid d a_{-k}\); similarly \(v\mid d a_{-k}\), using the fixed cleared coefficients. There are \(L\) choices of the ratio. Once it is fixed, the equation in \(g\) is a nonzero bounded-degree polynomial: the coefficient of \(g^k\) from \(c/d\) is nonzero and the constant Laurent coefficient cancels in the difference. Continue with the definite midpoint norm as above. Zero tail again has both step projections bounded. These exact results allow right-hand sides and coefficients of fixed polynomial height with fixed degrees.

The modular positivity is valid for these genuine rational masks too, not by assigning arbitrary values at poles. At a typical balanced prime \(p\asymp n\), in \(C_\pm\) first discard any chord whose evaluation would meet a pole modulo \(p\). A fixed bounded list of forbidden residues removes only \(Ln\) original chords on a raw-residue-capped stock: for each initial root the permitted forbidden differences name boundedly many residue classes of its opposite root. Alternatively the same pair count follows for typical primes by divisor averaging on nonliteral-pole pairs, plus the \(O(n)\) pairs at any literal fixed step. The nonzero cubic score-difference divisor bound shows the removed chord sum has squared \(L^2\) norm \(O(Ln)\); a zero score difference with distinct raw endpoints has bounded multiplicity. Its supremum is \(Ln\), so its \(L^4\) norm is \(O(Ln^{3/4})\). Hölder at the fourth powers therefore changes the zero-extra-frequency \(K_d^{+-}\) by \(o(T)\), uniformly at the same real \(d\); this is negligible also against \(H(d)\ge T/n^{o(1)}\). Evaluating the rational function on each permitted residue, averaging extra frequency \(j/p\) still retains a signed \( \gg H(d)/p\) numerator with the same true phase. The exact rational zero term is \(Ln^4\). No root, pole or label is chosen after seeing the individual opposite endpoint.

[Laurent calibration #49038932539 / job 150840411831](https://github.com/Su-long-ai/math/actions/runs/49038932539/job/150840411831) passed at `421a46c5`: 14,100 actual signed words under a fourth/negative-first/negative-third single-pole mask, with primitive denominator divisibility checked exactly and finite Fourier averaging residual below `5e-12`.
