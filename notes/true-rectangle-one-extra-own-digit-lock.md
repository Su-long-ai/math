# One true own-prime digit forces two physical defect marks

There is a single-extra-mark Cauchy extraction on the
positive exact folded fourth count. It simultaneously
matches the actual closure and the actual diagonal
defect one digit deeper at the **small own prime**.
The cost is one own-prime factor, not two.
A genuine exact off-diagonal for a fixed depressed
cubic shows why an additional digit of the closure
does not by itself lift the second defect further.

Use the actual matching and notation of the
[nonzero diagonal defect](true-rectangle-nonzero-diagonal-defect-window.md).
Write \(w=a+d-b-c\), \(A=a+d\), \(t=b-c\),
\(E=(d-a)^2-t^2+w(b+c)\), and \(D=f(a)+f(d)-f(b)-f(c)\).
Here \(f(x)=x^3+kx\); the labels \(p,q\) are true distinct
primes and \(pq\mid w,E,D\). Fix the named \(p\)-rows
\(a,b\equiv i\bmod p\), \(c,d\equiv j\bmod p\),
with distinct \(p\)-derivatives and \(p>3\).
In particular \(3(i+j)\) is a unit modulo \(p\).

## 1. Exact joint digit and positive Cauchy

Set \(\omega=w/(pq)\) and \(\epsilon=E/(pq)\), both
real integer labels before reduction. The exact equation
\(4D=w(w^2+3t^2+4k)+3AE\), divided by \(pq\), gives
\[
 3(i+j)\epsilon+\big(3(i-j)^2+4k\big)\omega
                      \equiv 4D/(pq)\pmod p .              \tag{1}
\]
The known \(p\)-row pair suffices; the corresponding
statement at \(q\) would require knowing the two actual
native \(q\)-rows of this square, which need not be the
same on the two sides of the folded count.

At fixed named bank and exact \(D\), let \(r(D)\) be the
total population (or positive weight) of a true oriented
square bank. Conditions imposed individually on each
square may be kept. The positive independent folded count
is \(\sum_{i_0,D}r(D)^2\). Split the true squares by
\(\omega\bmod p\), with populations \(r(D,\xi)\).
Cauchy gives exactly
\[
 \sum_{i_0,D,\xi} r(D,\xi)^2
                      \ge (CP)^{-1}\sum_{i_0,D}r(D)^2 ,
                                                               \tag{2}
\]
where the own band has \(p\asymp P\).
By the unit in (1), every surviving pair in this
positive count has simultaneously
\[
             p^2q\mid w-w',\qquad p^2q\mid E-E'.             \tag{3}
\]
The extra digit was extracted from actual integer labels,
not invented Fourier samples. The product in (2) is
essential: no Cauchy lower is asserted for an arbitrary
nonproduct pair subset already conditioned on all its
eight-root interactions.

Known crossed repeats remain cheap even after the
factor \(P\). In a fixed bank choose the full first
square with at most \(W^2\) choices, where \(W\) is
the true single-chord cap. If the second square
has a prescribed root matching a known first root,
its own true native \(q\)-mate is in a known \(pq\)
cell of size \(m_0\ll M^\eta n/(PQ)\). The other
true chord has a prescribed nonzero actual score
from \(D\), and therefore has divisor-many lifts.
There are only boundedly many repeated slot patterns.
This gives \(O(M^\eta W^2 m_0)\) in each named bank.
Summing \(O(P^3Q)\) banks with
\(W\ll M^\eta n^2/(P^2Q)\) yields
\[
         O(M^\eta n^5/(P^2Q^2))
\]
before or after (3), smaller than \(B_4/P\) with
a fixed margin when \(4a+2\beta<2\delta\) in the
notation of the fourth benchmark. Thus the gain
is compatible with removing actual cross-root
repetitions in that window. This does **not** show
\(w-w'\ne0\) or \(E-E'\ne0\), a short integer
menu in either, or an upper for the general
signed four-distinct term.

## 2. A genuine first-digit-only obstruction

Take \(p=5,\ q=11,\ k=488075,\ i=1,\ j=2\).
The true positive rectangles (ordered as \(a,b,c,d\)) are
\[
             (2216,3006,2612,3457),\qquad
             (1376,1091,617,1762).
\]
All eight roots are distinct. Both give the same actual
score \(D=7\,240\,133\,670\) for \(x^3+488075x\).
The own \(p\)-derivatives are distinct units. All four
actual \(p\)-contacts and all four actual \(q\)-contacts
have exact depth one, and the four native q derivatives
are distinct units in unit root classes.
Their nonzero opposite-gap resultants are
\(119\,221\,759\,800\) and \(166\,193\,732\,925\).
The two real ordinary and square defects of the
paired eight-root equality are nonzero. Here
\[
 (w,w')=(55,1430),\qquad
 (E,E')=(1\,693\,835,2\,366\,760).
\]
Thus \(w'-w=5^3\cdot11\) but
\(E'-E=5^2\cdot11\cdot2447\), with \(5\nmid2447\).
Even one extra closure digit beyond (3) does not
lift the second defect to \(p^3q\).
After dividing the true equation by \(pq\),
the next \(p\)-digit also sees the unknown second
digits of \(A\) and \(t\) (the cubic term in \(w\)
is already zero modulo \(p^2\) at this stage).
This is a **finite general-cubic** obstruction to
a formal implication from (1), not a pure-cube
obstruction, not an asymptotic weighted example,
and not a failure of (2).

[Exact regression](../experiments/true_rectangle_own_digit_lock_checks.py)
checks the full fixture, exact code, and actual valuations.
