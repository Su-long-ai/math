# An undoubled split factor, read from three real roots

**Unrestricted scalar eighth moment OPEN.** Work on the original integral
rows in §6 of [the four exclusive packet supplier](support-squarelinked-doubled-four-packets.md).
No elliptic doubling, synthetic roots, padded digit trick, or cheap name
assumption is used in the receiver here. \(L=M^{o(1)}\) includes the usual
uniform divisor losses, at fixed degree and polynomial height. The
depressed score is \(f(z)=z^3+\kappa z\), with fixed integer coefficients
after the usual lattice change of variables.

## 1. Prefix and exact resultant

Expose the genuine chord \((x,y)\) and one genuine endpoint \(u\) of its
partner, and put
\[
 h=x-y,\quad H=x^2+xy+y^2+\kappa,\quad
 k=u-v,\quad K=u^2+uv+v^2+\kappa,
\]
\[
 s(v)=hH-f(u)+f(v),\qquad N(v)=kH-hK.
\]
Use the nonzero chord sector \(hH\ne0\) and original nonzero score \(s\).
Over an algebraic closure, \(s=N=0\) implies \(kK=hH\), \(kH=hK\);
hence \(k=\pm h,\ K=\pm H\) with the same sign. Substituting
\(v=u\mp h\) makes each condition a nonconstant quadratic in \(u\).
There are at most four exceptional \(u\)'s per first chord. Otherwise
\(R_0=\operatorname{Res}_v(s,N)\) is a nonzero integer of polynomial
height, depending only on these three true roots.

Fix the actual global square-linked integer \(d\ne0\). With \(N_F\) the
primitive numerator in the opposite true row, the literal undoubled
factor is \(D=N(v)N_F+s(v)^2-ds(v)(N(v)-N_F)\). Thus
\[
 B=N+ds,\qquad A=dN-s,\qquad N_F B=s A+D .
\]
For a prescribed signed **integer** \(D\), \(R_D=\operatorname{Res}_v(B,sA+D)\)
is of polynomial height and \(B(v)\) divides \(R_D\). If \(R_D\ne0\),
\(B(v)\ne0\) on every admissible tuple and there are \(L\) possible \(v\):
enumerate the signed divisors and use the cubic \(B\) for each. Exact
\(s,N_F\) now follow, and the existing fixed-\((s,N_F)\) primitive
curvature decoder gives at most \(L\) actual opposite rows. Equivalently,
the receiver can start from \((s,N_F/s)\). The same argument with \(-d\)
handles the other split factor.

The exceptional integers \(R_D=0\) form a list of at most three *per
prefix*, since each must equal \(-s(v_0)A(v_0)\) for one root of \(B\).
If \(B(v)=0\) at an actual row and \(D=-s(v)A(v)\), simply saying
"enumerate \(v\) and read \(N_F\)" would be false. It is dealt with by the
following actual marked-prime argument, not hidden in a small list.

A good attached private prime \(p\mid D\), \(p\nmid d(d^2+1)R_0\), removes
all these exceptional integers at once. Indeed \(R_D=0\) would reduce to
a finite common root of \(B\) and \(sA\) modulo \(p\); the degree of \(B\)
is preserved. At such a root \(s=0\), or \(A=B=0\). Since \(d^2+1\) is a
unit, either alternative gives \(s=N=0\), impossible. On the ordinary
marked chart \(X=N/s,\ Y=N_F/s\), \(d^2=-1\) together with
\(XY+1=d(X-Y)\) forces \((X+d)(Y-d)=0\). Thus it is excluded by including
\(X^2+1,Y^2+1\) in the genuine unary high-order/pair prime screen. Their
exact integer numerators are never zero, and the nonzero \(R_0\) is a
further honest polynomial-height pre-draw screen. Primes in a fixed
positive-power scale dividing any one of these nonzero numerators number
\(O(1)\). In the reciprocal prime packet average these deletions cost
\(o(1)\) relative to that slot, with a bounded number of slots. No claim
is made on a preassigned packet whose primes all divide these flags.

Exceptional \(u\)'s per chord cost \(Ln^5\) globally by the direct raw
count: there are \(O(n^3)\) first rows with exceptional \(u\) and at most
\(Ln^2\) opposite rows per \(s\). For the latter, enumerate a directed
chord and apply the nonzero binary score divisor receiver, with
the zero binary score sector separately removed. This is an
ordered-root count; a per-\(s\) exceptional bound of \(O(n^2)\) alone
would not prove this global \(Ln^5\) estimate.

## 2. A distinct exact rational-graph cut

For each true early prefix, suppose a bounded-degree, polynomial-height
rational function \(\nu=A_0/B_0\in\mathbb Q(X)\), not an affine polynomial,
is forecast independently of the hidden \(v\) and opposite row. It may
vary with the prefix. Require exactly \(N_F=s\nu(N/s)\) on its finite
chart. Clear coefficients and homogenize the coprime pair to degree
\(e=\max(\deg A_0,\deg B_0)\). On any nonexceptional prefix \(s,N\)
have no common root.

If \(B_0\) has a finite pole root, remove its factor at infinity and
write the residual homogeneous denominator as \(B_f\), with
\(B_f(1,0)\ne0\). The nonconstant polynomial \(B_f(N,s)\) is coprime
to \(s A_h(N,s)\): its projective roots are finite and are disjoint
from those of the coprime numerator. It is nonconstant since each
\(N-\alpha s\) has degree at least two. Integrality forces its value
to divide \(s A_h(N,s)\), so it is a divisor of a nonzero
polynomial-height resultant. Enumeration gives \(L\) possible \(v\)'s.
If \(B_0\) is constant and \(\deg A_0\ge2\), use instead \(s(v)\):
\(s^{e-1}\) divides the homogeneous numerator up to its fixed constant
denominator, and \(s\) is coprime to that numerator. This again gives
\(L\). Fixed \(s,N_F\) reads the opposite row as above. On the exceptional
prefixes of §1, allow any \(v\), then the **given graph** fixes \(N_F\)
when the expression is defined. Thus the total raw count for this
prefix-adaptive *exact rational graph* cut, including exception, is
\(Ln^3\). Affine polynomials are outside the assertion (they only give
the automatic \(Ln^4\) with the full first row). In particular a finite
literal angular value \(Z\) forecasts
\(\nu(X)=(ZX-1)/(X+Z)\); for rational \(Z\) this never degenerates to an
affine polynomial because \(Z^2+1\ne0\). This is the undoubled
three-root version, not the two-root doubled elliptic argument.

## 3. A consequence for support names; not a solution of their price

For any polynomial-height nonzero integer \(D\), the number of possible
signed values with \(\operatorname{rad}|D|\le H_0\) is \(LH_0\). More
generally if a three-root prefix nominates any one polynomial-height
support integer \(C\), and the radical of \(D\) outside \(C\) is at most
\(H_0\), there are still \(LH_0\) choices of \(D\) per prefix. For each
outside radical, the remaining powers and signs use only the primes
of that radical and \(C\); on a polynomial-height range their number
is \(M^{o(1)}\): the available primes number \(O(\log M/\log\log M)\), the primes below \(\sqrt{\log M}\) use at most \(O(\log M)\) exponents each, and the total exponent on all larger primes is \(O(\log M/\log\log M)\). The same applies to a subpower menu of \(C\)'s.

On the good actual marked choice of §1 the corresponding true energy
mass is at most \(Ln^3 H_0\), with the original bounded multiplicity
of attachments. In particular on the positive same-weight stock
\(\gg T n^{-\beta}/L\) with \(T\ge n^{5+\delta}\), almost all that
stock has this outside radical \(>n^{2+\delta-\beta-\eta}\), for any
fixed \(\eta>0\) (with the stock's own fixed losses included in the
margin). Its own displayed private product is \(<n^{1+\delta}\).
In the plus case the early \(Q\) additionally divides the same factor
and is \(\asymp n^\beta\); hence even after discarding their prime
supports there remains a distinct-prime product \(>n^{1-2\beta-\eta}\)
in the plus factor, \(>n^{1-\beta-\eta}\) in the minus factor,
when these exponents are positive. Other old exclusive slots are units
in the relevant factor. The count neither enumerates these extra
prime names nor says that actual data put the two rows on an exact
rational graph. It is compatible with large moving prime menus.

## 4. Regression

See [the integer regression](../experiments/support-undoubled-rational-map-resultant-receipt.js)
(initial test commit `2e9e2e5ee18eebb7a7d1a9d7219d625afc4403b6`).
On the genuine undoubled eight-root fixture it checks both signed split
identities and resultant divisibility with one shared Bareiss integer
Sylvester implementation. It also checks fourteen small designed
exceptional resultant instances and seven prime-inheritance tests.
These are exact arithmetic regressions, not an asymptotic transfer
or a claim about arbitrary positive packet mass.
