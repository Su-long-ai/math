# Genuine fresh ordinary pole moduli and actual resultant squares

**A forced native prime product in the original mixed count.**
This uses the ordinary radical, not the odd kernel. At all its
primes the virtual chord lives at a pole, but the real four
roots instead certify a unit square of the *actual* resultant.
The same prime is automatically excluded from every finitely or
arbitrarily shifted integral A/B channel from that horizontal.

At exact nonzero cubic score \(d\) use real positive absolute
roots \((a,b;c,e)\) on the same nonzero-sign injective piece of
the depressed polynomial \(f(X)=X^3+kX\).
Write \(h=a+b-c-e\ne0\) for the true whole ordinary defect,
and \(R=(a-c)(a-e)(b-c)(b-e)\) for the actual nonzero
resultant. Fixed cubic normalization only changes heights
by constants; polynomial heights suffice for divisor bounds.

## 1. Raw mixed-count and fully labelled weights are separate

At fixed \(d\) and full other block, take an arbitrary nonzero
polynomial-height integer mask \(K\) supplied by that block.
Include \(6d\). If the ordinary radical of \(h\) outside
\(K\) is at most \(n^\tau\), enumerate that outside product
as an integer at cost \(O(n^\tau)\). After adding its primes
to \(K\), the bounded-height supported integers \(h\) have
only \(M^\eta\) possibilities by the usual divisor support
bound. This is **ordinary radical**, so all prime powers in
\(h\) are allowed. For each actual \(h\), choose one real
root in at most \(n\) ways and finish its actual other three
roots by their exact prescribed ordinary and cubic sums
and their nonzero three-pair-sum product. Labels on real
nonzero gaps only multiply by divisor losses.

Thus at the original true mixed lower \(T/P\) (up to logs)
the bad mass is \(O(M^\eta n^{5+\tau}/P)\) when the marked
block is known, and \(O(M^\eta n^{5+\tau})\) in the other
orientation. The first known marked block has raw count
\(M^\eta n^4/P\); the second has raw count \(n^4\).
There is no \(QS\) cost unless one asks to insert the
free block's unknown marked primes in the mask. For
\(T\ge n^{5+\delta}\), \(P=n^a\), take \(\tau<\delta-a\)
with slack to impose both outside radicals \(>n^\tau\)
on the same original mixed mass. The masks can each include
the entire other actual \(h\), so the selected pole products
of the two blocks are mutually coprime, as well as avoiding
all specified opposite whole-record tags.

For the **fully locked** \(p,q,s,d\) pair count there is
also a separate proof: at fixed source the small ordinary
radical gives an actual target \(h\)-list of size \(M^\eta n^\tau\).
Use the
[absolute equal-height upper and relative menu transfer](fully-locked-arbitrary-horizontal-menus.md),
with \(\tau<1+\delta-2a-b-c\) on \(Q=n^b,S=n^c\).
No \(n\) root enumeration enters that relative argument.
It does not automatically work for the \(q\)-only ordered
row lock, whose exact-height diagonal is not known at the
same scale. The simpler *intrinsic* condition that the mask
contain only \(6d\), and a nontrivial outside part exist,
may be pre-pruned on the original mixed mass before either
lock; this suffices for the
[translated channel thinness](translated-actual-channel-product-class-fibres.md).

## 2. At a pole, only the real block supplies the square

Let \(\ell\mid h\), \(\ell\nmid 6d\) be one of the genuine
outside primes. Modulo \(\ell\), both ordinary pair sums
are \(s_0=a+b=c+e\) and
\[
              d=3s_0(ce-ab).
\]
The normalized linear term \(kh\) cancels. If \(F_1(X)=X^2-s_0X+ab\)
and \(F_2(X)=X^2-s_0X+ce\), then \(F_2(a)=F_2(b)=ce-ab\).
Consequently
\[
       R=F_2(a)F_2(b)=(ce-ab)^2
                    =\left(\frac{d}{3s_0}\right)^2 \pmod\ell
\]
with a **unit** root. This is a compatible root on the
entire genuine squarefree pole modulus by CRT (indeed the
same rational expression modulo each prime).
No claim about the exact global squareclass of \(R\), about
odd valuations of \(h\), or about the size of an individual
prime factor is made.

On the other hand \(A(h,X)\equiv-d\) and
\(B(h,X)\equiv d^2\pmod\ell\) identically as polynomials
in \(X\). Thus this entire native pole product is disjoint
from the support of **every** evaluation of the two
integral channels from this \(h\), even after one chooses
further integer translates after seeing the other block.
On primes of \(\ell\mid h,\ell\nmid6d\), the virtual product
\(zw=(h^3+kh-d)/(3h)\) has negative valuation, and all six
inverse virtual roots are nonintegral by the proof linked
above. This is a different genuine local certificate from
the finite endpoint or three-preimage certificates at
A/B-primes. It gives no private assertion against all
oppositely oriented pair-dependent tags.

[Exact sample](../experiments/actual_resultant_private_pole_checks.py)
checks the actual pairwise coprime pole moduli and their unit
resultant roots on a shared-level tuple. The two resultants
are different over the integers. Neither the example nor
the forced ordinary prime supports close the residual.
