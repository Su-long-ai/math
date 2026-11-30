# A true mixed odd-squareclass cut, with an ordinary-pole alternative

**An absolute residue-sensitive estimate on a genuine mixed
subfamily.** In contrast to the [fresh ordinary radical estimate](actual-vertex-and-virtual-defect-score-code.md#4-reduced-numerators-and-an-actual-mixed-radical-extraction),
this counts *odd valuations*. Its output has an indispensable
alternative between numerator primes and primes of an ordinary
pole. The normalization also makes this only a critical or
higher-density cut, not an upper throughout the low-density
residual.

Use the normalized fixed or polynomial-height depressed cubic
\(f(z)=z^3+kz\), a true nonzero exact level \(d\), and an actual
signed role \(z\) of a true four-root block at that level.
Put \(h\) equal to its whole ordinary defect and let
\(H_*\) bound the absolute sizes of the relevant normalized \(h\)'s;
all data have polynomial height in \(M\). For \(h\ne0\) use either
of the two rational marks
\[
 T_1(h,z)=J_d(h)-f(z)(d-f(z)),\qquad
 T_2(h,z)=\frac{d-f(z)+f(z-h)}{h},
\]
where \(J_d\) is the actual virtual score product. No integer or
actual membership of a virtual mate is needed. For a nonzero
rational number \(t\), its signed squarefree class is the unique
signed squarefree integer \(e\) such that \(t=e w^2\),
\(w\in\mathbb Q\). The *fresh odd part* outside a prime set is the
product of primes of this \(e\) outside that set, regardless of
whether their original odd valuation was positive or negative.

## 1. The exact fixed-squareclass count

For fixed \(d,k,e\), the number of ordered actual pairs \((h,z)\)
of polynomial height with \(|h|\le H_*\) and \([T_j(h,z)]=e\)
is
\[
                    O_\eta(M^\eta H_*^{1/2})
\]
away from a bounded number of exceptional horizontal values.
The exclusions are the pole \(h=0\), the zeros of the mark,
and the corresponding zero of the inhomogeneous norm below;
all are treated separately when counting actual blocks.

Indeed at any prime \(p\nmid3d\) dividing \(h\),
the valuation of \(T_1\) is \(-3v_p(h)\) because its integer
cleared numerator at \(h=0\) is \(-d^3\), and that of \(T_2\) is
\(-v_p(h)\) because its numerator is \(d\) at zero. Hence any
prime with odd order in \(h\) belongs to the support of \(3de\).
The signed squarefree part of \(h\) has only divisor-many
possibilities. For each, \(h=\mu u^2\) gives
\(O(1+H_*^{1/2})\) allowed integers. These are ordinary integer
values, not an assertion that their root fibres occupy a fixed
progression.

For each such \(h\), with \(T_1(h,z)=e w^2\),
\[
             (2f(z)-d)^2-4e w^2=d^2-4J_d(h).
\]
The right hand side vanishes at only boundedly many \(h\)'s:
\(J_d\) is a nonconstant rational function of degree nine.
Otherwise it is a fixed nonzero binary norm. To track denominators,
write \(D=\operatorname{den}(J_d(h))\). Since \(De w\) is rational
with integer square \(D^2 e T_1(h,z)\), it is integral. Multiply the
identity by \((De)^2\) and factor in \(\mathbb Q(\sqrt e)\). Both
integral factors have polynomial height, and the pair has a fixed
nonzero rational-integer product of polynomial height. The
[uniform norm divisor bound](combined-mark-quadratic-class-bound.md#2-a-quadratic-splitting-field-with-uniform-squareclass-count)
gives only \(M^\eta\) possibilities, including the split case,
and then the cubic gives at most three actual \(z\)'s.

For \(T_2\) the identity to use is
\[
            3(2z-h)^2+4e w^2=4d/h-h^2-4k.
\]
The last expression has at most three nonzero horizontal zeros.
After multiplying first by 3, clear denominators with
\(D_2=|h|\) as above and use the same inhomogeneous norm over
\(\mathbb Q(\sqrt{-3e})\) (again a split sign case is harmless).
This gives the same divisor bound. At a fixed \((h,d,z)\), the
genuine four-root completion is divisor-many by the nonzero
three-pair-sum factorization; this requires the actual
distinct-root, common nonzero-sign sector.

## 2. Charge the free block, not a supplied prime menu twice

Fix the actual **marked** inner block, including its \(p,q,s,d\).
As in the genuine mixed inverse, there are
\(O(M^\eta n^4/P)\) such raw blocks. It may supply any prime
support of a nonzero polynomial-height integer, and already
contains all its own marked primes. In the freely compared
outer block consider one of the two rational marks above, with
fresh odd part at most \(n^\tau\). At the fixed inner block,
enumerate that fresh squarefree part in \(O(n^\tau)\) ways, then
the permitted signed part on the supplied support in divisor-many
ways. Every realized \(e\) has polynomial height because the
original rational mark does. §1 now leaves at most
\(O(M^\eta n^\tau H_*^{1/2})\) pairs \((h,z)\), and the remaining
actual roots again cost only the divisor bound.

Consequently the original mixed count of this subfamily is
\[
                         \ll_\eta M^\eta n^4H_*^{1/2}n^\tau/P .
\]
The finitely many exceptional horizontal positions at fixed
inner \(d\) cost at most \(M^\eta n^5/P\): choose the actual
\(z\) and complete its three mates. Exact zero (T_j) gives
the stronger divisor count by the
[vertex-code or direct-deficit proof](actual-vertex-and-virtual-defect-score-code.md).
The true ordinary zero can also be handled as one such fixed
horizontal value before introducing virtual rational marks.

At the original \(T/(P(\log n)^{O(1)})\) lower with
\(T\ge n^{5+\delta}\), this gives a strict power saving if
\(H_*^{1/2} n^\tau\le n^{1+\delta-\xi}\) for fixed \(\xi>0\).
In particular in the fixed-polynomial critical regime
\(H_*\ll M\asymp n^2\) one may take any fixed
\(\tau<\delta\) with slack. A moving affine normalization must
retain its actual \(H_*\), and an unrestricted converse claim
with the extra \(QS\) enumeration is not justified.

Finally the reduced numerator and denominator of either rational
mark are coprime. Thus a forced fresh odd part \(>n^\tau\)
means a fresh odd numerator part **or** a fresh odd denominator
part \(>n^{\tau/2}\), not necessarily the first. Outside
\(3d\) the second is the same as the corresponding odd part
of \(h\), by the exact pole orders. A prime of this pole branch
does not mean that a virtual cubic chord exists at the prime:
the rational score has a pole there. If both independent
thresholds for the numerator and the ordinary pole have total
exponent less than \(\delta\) at critical height, their joint
smallness is ruled out on the same mixed scale. This does not
prove independently large odd parts of the two genuine
ordinary-radical channels, nor does it yet bound the generic
residual.

There is nevertheless a different **actual** certificate at every
good prime of the pole branch. For an outer block
\((a,b;c,e_0)\), a prime \(\ell\nmid3d\) dividing its ordinary
\(h=a+b-c-e_0\) gives a common ordinary sum
\(s_0=a+b=c+e_0\) in the residue field. Here the normalized
linear score cancels and
\[
       d=3s_0(ce_0-ab),qquad
       (a-c)(a-e_0)(b-c)(b-e_0)=(ce_0-ab)^2\pmod\ell .
\]
Both \(s_0\) and \(ce_0-ab\) are units since \(d\) is one.
Thus an ordinary-pole modulus supports a genuine unit square
root of the **actual resultant**, namely \(d/(3s_0)\), rather
than a finite virtual \(J_d\) relation. This separate local
identity does not imply equality of two resultants or remove
the generic off-diagonal.

## 3. The actual endpoint's quadratic discriminant has no pole alternative

For the nonzero **depressed** coefficient \(k\ne0\), the actual
endpoint discriminant
\[
                           E_z=-3z^2-4k
\]
has a sharper and different property. Each prescribed nonzero
rational squareclass of \(E_z\) occurs at only divisor-many actual
integer \(z\)'s. Indeed \(E_z=e t^2\) for signed squarefree
integer \(e\) forces rational \(t\) to be integral (its reduced
denominator squared divides \(e\)). Then
\(3z^2+e t^2=-4k\ne0\) is a fixed nonzero binary norm after
multiplication by 3, and the uniform divisor bound applies.
The at most two values with \(E_z=0\) are handled separately.
For pure cubes this statement would be false: the nonzero
class is always \([-3]\).

Fix again the actual marked inner block and a supplied
polynomial-height prime support from its known values. The
outer block whose specified actual root has fresh odd part
of \(E_z\) at most \(n^\tau\) has \(M^\eta n^\tau\) choices for
that root by the fixed-class argument. With one actual root
and the exact \(d\) fixed, choose one further opposite-to-the-
remaining-pair slot in at most \(n\) ways. The last two slots
can be chosen with the same sign, so their fixed cubic sum
has divisor-many representations on the common sign
piece: the ordinary pair sum divides the normalized
polynomial score and then fixes the product. Thus at the
original mixed scale the bound is
\[
                         M^\eta n^{5+\tau}/P .
\]
Here there is **no** \(H_*^{1/2}\) price, and the conclusion
has no rational-denominator alternative. It is negligible
for \(\tau<\delta\) with slack even away from the critical
height relation. In the opposite direction fix the
unmarked outer four roots, still with a specified
polynomial-height prime support. The same proof yields
\(M^\eta n^{5+\tau}\) since all genuine inner labels attach
by divisors once their actual four roots are known; this
comparison needs \(\tau<\delta-a\) with slack and does not
allow the unknown inner tagged primes to enter the
support unless the corresponding unit conditions have
already been proved.

For \(E_z=0\) each counting argument keeps only the bounded
root menu and costs at most its corresponding \(\tau=0\)
bound. A fixed number of actual role tests, for example
all four roles on the freely compared side, can be imposed
on the same genuine mixed lower. This produces true
endpoint quadratic fields with fresh odd prime support
outside any supplied known-side masks. It does not prove
that different endpoint fields from the same unknown block
are independent, or that the fresh discriminant primes
also divide its alternate-root numerator.
