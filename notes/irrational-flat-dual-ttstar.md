# An irrational true-level slice with flat signed dual and no tested rational returns

**Scope.** This is a selected, positive-measure subset of an actual level of a positive root set, not the complete level and not an excess-carrying level. The explicit slice has far too little eighth mass to disprove the main conjecture. It tests whether pointwise dual delocalization plus vanishing nontrivial rational-orbit returns alone guarantees signed TT* minor absorption. It does not.

Let t run through primes congruent to 1 modulo 4; put P=t^20 (a scale, not necessarily a prime), M=P^2, R=M^(5/4), and let U be the union of the two precise payable arc sets in the companion note (ordinary cutoff R with radius R/(uM^3), and D_3(u)<=M with radius 1/(M^2D_3(u))). There exist

* an unweighted A subset [M/2,M] with n about P;
* E contained in a dyadic level of |F_A|, on which |F_A|=(1+o(1))n/sqrt(t);
* g=1_E F_A/|F_A|, mu=|E|;

such that, uniformly for every x in A,

    z_x := integral_E e(alpha x^3) overline{g(alpha)} d alpha
          = (1+o(1)) mu/sqrt(t)        (relative complex error).         (1)

For every ordinary 2<=u<=R and every u>=2 with D_3(u)<=M,

    (1/u) sum_{a mod u}|E intersect (E+a/u)| / mu = 1/u.                (2)

This is the SMALLEST possible normalized return (only a=0 contributes). Moreover the supremum over a common additive shift of this left side is also attained at zero, by nonnegative Fourier coefficients of the autocorrelation. Yet with the actual sparse kernel F_A (not the complete ambient one),

    Re integral_{alpha,beta in E; alpha-beta outside U} F_A(alpha-beta)
                      overline{g(alpha)} g(beta) d alpha d beta
          =(1+o(1)) n mu^2/t.                                            (3)

Since V=(1+o(1))n/sqrt(t), (3) is asymptotic to the full Cauchy threshold V^2 mu^2/n, not smaller by any fixed factor. The flatness (1) precludes a smaller root subcore being principally responsible for the signed dual form. All roots are macroscopic, and the spectral slice is a thickened finite progression of *irrational* step.

## 1. Genuine positive root set

Write e(z)=exp(2pi i z). Choose theta,c independently with Haar distribution on the circle. With T the set of nonzero quadratic residues modulo t, include an integer x in [M/2,M] if

    ||theta x^3-c-b/t|| <= 1/(2Pt)    for some b in T.

The intervals are disjoint; call the corresponding root count N_b. For any distinct roots x,y the two residues theta x^3-c and theta y^3-c are jointly Haar: the integer matrix of this map has nonzero determinant y^3-x^3, hence maps the torus onto itself (also immediate by character orthogonality). Thus for fixed b the indicators over roots are pairwise independent; E N_b about P/t and Var N_b<=E N_b. All E N_b have the same value. Cauchy-Schwarz gives expected total variation sum_{b in T}|N_b-E N_b| << sqrt(Pt). With probability 1-o(1) this is o(P/t): for example bound it by t sqrt(Pt), still o(P/t) for P=t^20. Hence n=sum N_b about P and sum_b |N_b-n/|T||=o(n/t).

Put J=t floor(P/t^2), let I={1<=j<=J:t does not divide j}. Each nonzero class mod t occurs equally often. For |j|<=J and x in cell b, e(j theta x^3)=e(jc+j b/t)(1+O(1/t^2)), uniformly. Therefore for j not divisible by t,

    F_A(j theta) = e(jc) n (sqrt(t) chi(j)-1)/(t-1) + o(n/t),         (4)

where chi is the quadratic character modulo t. The classical real quadratic Gauss sum has sign +sqrt(t) for e(+x/t) and t=1 mod4; even without its sign, multiplying by the common unit phase in this formula yields the same normalized identity (1) after conjugation. Formula (4) follows from 1_T(b)=(1+chi(b))/2 on b!=0. In particular the phase is e(jc)chi(j)+o(1/sqrt(t)). There is no independently chosen coefficient on the roots.

## 2. Selecting an honest interval width and excluding rational returns

Take w=1/(M^3 t^2). Define E as the union of the radius-w intervals about j theta for j in I. Varying alpha across an interval alters F_A by O(n/t^2)=o(n/t); every such interval is in the stated actual large-amplitude band. Also every individual e(alpha x^3) changes by O(t^-2).

For a nonzero h=i-j with |h|<=J, h theta is uniformly distributed. The probability that any such h theta is within 2w of any point a/u for u<=R or D_3(u)<=M is O(J w (R^2 + M^(2+eps)))=o(1), using the effective-height summation from the companion note; here J about P/t and R^2=P^5, so the leading term is O(t^-3). This also ensures that the intervals in E are disjoint (include a=0). For i=j and a not zero mod u, self-overlap is impossible since 2w<1/u throughout these two families (effective moduli have u<=M^2). Thus a choice outside this exceptional event satisfies (2). Almost every admissible theta is irrational. If desired one can force (2) for every u<=M^D with any fixed D by making w still smaller; the displayed polynomial width already covers the two important families.

For x in cell b, average e(alpha x^3)overline{g(alpha)} over these intervals using the phase in (4). The variation and phase errors contribute o(1/sqrt(t)) uniformly. The main term is

    (1/(t-1)) sum_{j=1}^{t-1} chi(j)e(j b/t)
         = sqrt(t)/(t-1),

since every b is a quadratic residue. This proves (1) for ALL the actual roots. It follows by orthogonality of the signed kernel (or direct expansion) that the full signed TT* form is (1+o(1)) n mu^2/t.

## 3. Removing the entire payable major difference set

Thicken U by 2w. Its Haar measure is O(P^(-1+eps)): the ordinary arcs have nominal measure O(R^2/M^3)=O(P^-1), the effective arcs have measure O(M^(-1+eps)), and the thickening adds O(w(R^2+M^(2+eps))). Among ordered pairs i,j in I the expected fraction for which (i-j)theta lies in this thickening is O(P^(-1+eps)+1/J)=o(1/t), with the last term covering exact diagonals. By Markov one may realize a still o(1/t) fraction, e.g. at most t^-2, simultaneously with the earlier high-probability events on (theta,c). Pairs of intervals not so marked have no differences in U. For bad pairs use |F_A|<=n; their absolute contribution is o(n mu^2/t). Subtract from the full signed form to prove (3).

**Precise limitation.** mu=2w|I| is of order P^-5 t^-3. Its own eighth mass is of order P^3/t^7, less than even the n^4 trivial diagonal scale. The arithmetic constraints of a leading hereditary excess level therefore cannot be replaced by just flat signed coefficients and the absence of tested rational returns. No statement is made about signed minor absorption on the *whole* level of this construction or under a large eighth-excess hypothesis.
