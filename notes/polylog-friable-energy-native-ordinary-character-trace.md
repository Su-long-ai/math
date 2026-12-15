# True shift characters at a native-plus-ordinary denominator

2026-12-15 UTC · **A proved character receiver and authentic
four-endpoint transfer. The signed full-energy bound is not proved.**

Freeze \(y=(\log X)^{3/2}\) as in the
[primitive height reduction](polylog-friable-energy-primitive-envelope.md).
All heights below are fixed polynomial scales in the actual
extremizing height \(T\). Work in the true squarefree-private
sector when the native mark needs to be squarefree.

## 1. Complete character moments with literal smooth roots

Let \(m\) be squarefree, \(m=T^{\zeta+o(1)}\), and take a
true smooth unit stock \(U\subseteq[1,H]\), \(H=T^a\), of
total normalized counting mass \(N=T^{a/3+o(1)}\)
(up to subpower weights). For a character \(\chi\) primitive
at every \(p\mid m\), put \(B_\chi(v)=\mathbb E_{u\in U}
\chi(1-uv)\). Extend the character by zero outside the units.
For any sufficiently large fixed \(k\),
\[
                        \sum_{v\bmod m}|B_\chi(v)|^{2k}
                                 \ll T^{o(1)}\sqrt m.               \tag{1}
\]
Expand the \(2k\) literal slots. At each prime where the
ratio of the two polynomials is not a power of the local
character order, the usual finite-field Weil bound gives
\(O_k(\sqrt p)\); the excluded poles and zeros cost \(O_k(1)\).
A bad prime has no singleton slot residue, because at each
distinct unit root \(v=u_i^{-1}\) its signed multiplicity
would otherwise be \(1\) or \(-1\). For any fixed \(d\mid m\)
and selected bad partitions, expose the \(2k\) slots
in order. For each \(p\mid d\), at least \(k\) slots are
constrained to the previous representative of a residue
block. Let \(d_i\) be the product of the constraints at
slot \(i\). Then \(d_i\mid d\) and \(\prod_i d_i\ge d^k\).
The actual smooth AP cap thus gives probability at most
\[
    T^{o(1)}\prod_i\min(H,d_i)^{-1/3}
                    \le T^{o(1)}\min(H,d)^{-k/3}.
\]
For \(d>H\), the last inequality uses
\(\log\min(H,d_i)\ge(\log H/\log d)\log d_i\).
There are only \(T^{o(1)}\) possible partitions at all
primes because \(k\) is fixed. The CRT completes (1):
divide out \(\sqrt m\), then sum \(\sqrt d\)
times the displayed probability. Choose \(ka/3>\zeta/2\).
No assumption about the residue distribution of the
second root has been inserted here.

There is a stronger **average over all characters**
(no primitive condition) on the complete numerator bank:
\[
 \mathbb E_{\chi\bmod m}\sum_{v\bmod m}|B_\chi(v)|^{2k}
                                    \ll T^{o(1)}.                  \tag{2}
\]
Character orthogonality now imposes equality of the two
literal products modulo \(m\). If the resulting degree
\(\le k\) polynomial is nonzero modulo \(p\), it has
at most \(k\) roots there. If identically zero, unique
factorization over the field and the fixed constant term
force equal multisets of the nonzero \(u_i\)'s, so the
same partition argument applies. Sum \(d\) rather than
\(\sqrt d\) over bad divisors and choose \(ka/3>\zeta\).
This is not a pointwise bound for a fixed exceptional
character.

## 2. A mixed modulus whose second stock really disperses

Let \(q\asymp Q=T^\nu\) be a true squarefree smooth mark
and \(r\asymp R=T^\omega\) an independent ordinary prime
\(>y\). Take \(m=qr\). Use a second actual smooth stock
\(V\) of height \(H_2=T^{1-a}\), with full mass exponent
\(H_2^{1/3+o(1)}\). Unit filters can be imposed; dropping
them for the collision upper is valid and this does not
change the population exponent in the broad private bank.
For example, top primes dividing \(q\) occupy only
\(O(\log T/\log\log T)\) slots in a bank of
\((\log T)^{3/2+o(1)}\) top primes. Averaged over the
full native and ordinary banks, the normalized residue
collision of \(V\) is at most
\[
 H_2^{-1/3+o(1)}
           + \frac{T^{-\epsilon+o(1)}}{Q^{1/3}R}.               \tag{3}
\]
The first term is the physical root diagonal. For each
actual nonzero difference, there are \(O(1)\) ordinary
primes \(r\) in the given polynomial bank which divide it.
Sum over the simultaneous **native** divisibility using
the [true weighted gap-pair bound](polylog-friable-energy-smooth-gap-pairs.md),
then divide by the actual bank counts
\(Q^{1/3+o(1)},R^{1+o(1)}\). For a squarefree smooth bank
from top primes, its lower exponent follows by choosing
distinct top prime products of the prescribed polynomial
height and then pigeonholing their subpower size band.
The very same estimate holds for the residue distribution
of \(v/c'\), where \(c'\) is any independent true unit
stock, possibly a different stock at each \(q,r\):
multiplicative convolution by a probability measure cannot
increase the \(\ell^2\) norm. The probability weights
here are positive even when testing a subsequent phase.

Use (1) at exponent \(4k\) and Cauchy in the \(v/c'\)
variable. If \(\lambda_{q,r}\) is the normalized
genuine residue distribution, Jensen first gives
\[
 \mathbb E_{q,r}
 \left|\sum_z\lambda_{q,r}(z)B_{\chi_{q,r}}(z)\right|^{2k}
 \ll T^{o(1)}(QR)^{1/4}
               \big(\mathbb E_{q,r}\|\lambda_{q,r}\|_2^2\big)^{1/2}.
\]
The same upper works for phase-weighted \(\lambda\) bounded
pointwise by the positive stock. This gives a fixed
cancellation exponent whenever
\(\omega>\nu/3,\ \nu+\omega<2(1-a)/3\); the strict
first inequality can be slightly relaxed by (3).
For a pure native modulus the corresponding AP cap
is only \(q^{-1/3}\), so distinct literal stock size
\(>\sqrt q\) alone would not justify this step.

## 3. Attaching the ordinary prime to the same four roots

Do not require the above-cutoff \(r\) to divide a true smooth
endpoint. Retain the actual fourth short cofactor \(w\) in
\(d=q w\), and apply the same **positive** congruence relaxation
\[
                    a+b=c+q w\pmod {qr}.
\]
Each exact original equality passes every additional ordinary
modulus. The integers \(a,b,c'=c+qw\) on a genuine equality
are positive of polynomial height, and each loses only \(O(1)\)
ordinary primes to an unwanted nonunit. In the fixed private
native sector, \(a,b,c'\) are also units modulo \(q\). Cover
\(a=uv\) by genuine products with \(U\) near \(T^a\) and
\(V\) near \(T^{1-a}\), using a genuine prefix on the original
root and positive enlargement only for the upper count.
Then expand the literal unit equation
\(b=c'(1-u v/c')\) by multiplicative characters modulo \(qr\):
its normalized indicator is
\(\mathbb E_\chi\overline{\chi(b)}\chi(c')\chi(1-u v/c')\).
The phase-weighted numerator law after averaging \(c'\) is
pointwise bounded in absolute value by the genuine positive
quotient distribution, not itself a positive distribution.
The new numerator distribution \(v/c'\) is covered by (3);
\(c'\) did not have to remain smooth. This is an actual
same-word attachment, not an extra random restriction on
the underlying fourth endpoint.

The total four-root mass, including the smooth \(q\) bank
and the retained \(w\) but averaging over \(r\), is
\(T^{4/3+o(1)}\). The principal term costs
\(T^{4/3-\nu-\omega+o(1)}\). For example,
\(\nu=.4,\ \omega=.205,\ a=.06\) gives both a
below-\(3/4\) principal term and true primitive
Karatsuba cancellation. However that fixed saving on the
trace, even with ideal \(T^{-1/6}\) complete Mellin norm
for the remaining \(b\) stock, only controls the corresponding
nonprincipal upper near \(T^{7/6}\), far above the target.
Imprimitive characters of \(qr\) also must be paid separately.
The required stronger estimate is signed over the remaining
character phases of the same \(b,c'\) stocks. None of (1)–(3)
or the correctly scaled principal term proves it.


## 4. The exact imprimitive floor

Write \(A_q(j)=\sum_{s\in\mathbb Z}
 {\mathbb P}(a+b-c=q s)\,e(js/r)\) with the same true
ternary stock, and let \(F_w\) be the normalized additive
polynomial of the **genuine** fourth cofactor. Exact
orthogonality in the ordinary direction gives
\[
      \mathbb P(a+b-c=qw\bmod qr)
           =\frac1r\sum_{j\bmod r}
                  A_q(j)\overline{F_w(j/r)}.
\]
Thus removing every nonzero CRT-\(r\) contribution still
leaves \(A_q(0)/r\), the genuine \(q\)-only ternary
inventory. The normalized target from this method
is \(T^{-7/12}\), so at \(\nu=.4,\omega=.205\)
one would need \(A_q(0)\ll T^{-7/12+.205}\),
much stronger than the current generic \(q\)-bound.
Equivalently the characters principal at \(r\), jointly,
give exactly \(1/\varphi(r)\) times this positive
\(q\)-only inventory, with unit checks on \(c+qw\) and
\(c+qw-a\). Both are nonzero in its allowed native class,
so each loses only \(O(1)\) ordinary divisors across the
bank. Primitive character cancellation does not pay this
imprimitive floor.

Retaining \(w\) does give a direct fixed-power bound on
its **enlarged** two-factor additive polynomial on most
ordinary \(r\). Cover \(w=uv\) by genuine blocks up to
\(y\sqrt{T/Q}\); away from the physical diagonal, the average
ordinary collision in each block costs at most \(T^{o(1)}/R\)
by the literal nonzero difference divisor count.
Hence for almost all ordinary \(r\), the complete bilinear
Fourier bound for unit \(jq\bmod r\) is
\[
      \left|\mathbb E_{u,v}e(jq uv/r)\right|
                   \ll T^{o(1)} R^{1/2}(T/Q)^{-1/6}.
\]
At \(\nu=.43,\omega=.17\) this does save a power. This
particular product majorant substitutes only at the
positive congruence stage, not pointwise over the original
cofactor Fourier polynomial. Grouping by the true ternary
label \(h=a+b-c\) gives a conditional sum over actual
\(q\mid h\), with subpower choices for each \(h\ne0\).
The coefficients of the corresponding \(q\)-rows are
therefore dependent on \(h\); replacing them by independent
\(q,u\)-stocks to obtain extra bilinear gain is not valid.
The remaining task is a negative centered covariance
strong enough to remove the excess of \(A_q(0)/r\), or
a new near-uniform native ternary estimate.
