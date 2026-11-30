# Exact closure windows and shared slopes in the true two-square count

There are three genuine ordinary-variable subcounts at
the marked fourth scale: a global closure interval
for one square, a fixed nonzero **difference of two**
closures, and agreement of the actual ordinary--square
slope of the two independent squares. They retain
the exact scalar score \(D\) and both original true
modular matchings. None is a generic concentration
assertion for the remaining high fourth mean.

Use the [actual fourth-bank notation](large-q-row-bank-fourth-benchmark.md)
with \(M\asymp n^2,\ P=n^a,\ Q=n^{1/2+\beta}\),
true light \(p,pq\) caps, \(W\ll M^\eta n^2/(P^2Q)\)
for each named directed chord bank, and
\(B_4=n^{6+2\delta}/(P^5Q^4)\).
For an actual square \(a,b,c,d\) on a common
nonzero-sign root piece write
\[
 \begin{split}
 u=b-a,\quad v=c-a,\quad w=a+d-b-c,\quad
 A=a+d,\quad B=b+c,\quad t=b-c,\quad s=d-a,\\
 D=f(a)+f(d)-f(b)-f(c),\qquad
 Q_{\square}=a^2+d^2-b^2-c^2 .
 \end{split}
\]
The depressed cubic is \(f(x)=x^3+kx\).
The two actual own \(p\)-gaps \(u,u+w\) and native
\(q\)-gaps \(v,v+w\) are nonzero, and hence
\(pq\mid w\). We count actual square weights at
most one; all completions retain the true roles.

## 1. One global nonzero closure interval

For any fixed true \(w,D\), a single actual corner
\(a\) pins the remaining three up to divisors:
\[
        D-f(a)+f(a-w)=3(b+c)(d-b)(d-c).                     \tag{1}
\]
This is the true equal-pair-sum identity
\(d+(a-w)=b+c\). The right side is nonzero since
\(B\ne0\) and the two genuine gaps on that side are
nonzero. After choosing their values from signed
divisors, \(b,c,d\) are recovered. The virtual
\(a-w\) is used only in evaluation, not as a root
of the input. Thus in a named bank \(i_0=(p,q,i,j)\)
the weighted population \(r_{i_0}(D,w)\) is
\(O(M^\eta n/P)\) uniformly in \(D,w\).

For fixed literal \(w\), one can choose actual
\(a,b\) in their light common own \(p\)-row and
\(c\) in its true \(pq\)-cell sharing the \(q\)-row
of \(a\). Then \(d\) is fixed. This bounds the
total weight of that closure in the bank by
\(O(M^\eta n^3/(P^3Q))\). Let \(H_{i_0,w}\) be
the scalar score phase \(\sum_D r_{i_0}(D,w)e(\alpha D)\).
By Parseval,
\[
      \|H_{i_0,w}\|_2^2\ll M^\eta n^4/(P^4Q).
\]
When \(w\ne0\) the true band primes \(p,q\) are
divisor-attached from this **literal** \(w\). After
the \(O(P^2)\) possible own row pairs,
\[
                    \sum_{i_0}\|H_{i_0,w}\|_2^2
                          \ll M^\eta n^4/(P^2Q).             \tag{2}
\]
The zero closure cannot be used in this prime
attachment; it is separately handled by (1)
with \(w=0\) and the genuine parallelogram count.

Let a single global real interval, possibly displaced,
have width at most \(K P Q\), \(K\ge1\). Mark only
its true nonzero closures. Each named bank has
\(O(1+K)\) literal possible multiples of \(pq\)
in it. Use Cauchy over these closures in that bank
and (2) over their \(O(1+KPQ)\) global literal
possibilities. The marked score phase satisfies
\[
             \sum_{i_0}\|H_{i_0,\mathrm{marked}}\|_2^2
                         \ll M^\eta K^2 n^4/P.               \tag{3}
\]
Against the independent opposite square, exact
orthogonality and Cauchy bound the true marked
folded count by
\(\bigl(M^\eta K^2 n^4/P\cdot\mathcal E_4\bigr)^{1/2}\).
It is negligible **relative to a record
\(\mathcal E_4\ge B_4\)** with a fixed margin if
\(2\log_n K+4a+4\beta<2\delta\).
In particular no companion ordinary gap, diagonal
defect, or \(q\)-row was supplied.

This is an ordinary window common to all true
labels. An individually chosen interval around
the other square's \(w'\) may sweep the whole
ambient range and cannot borrow the global literal
count in (3). Even the elementary positive
\(|w-w'|\le KPQ\) comparison by adjacent intervals
costs \(O(K\sum_{i_0,D,w}r_{i_0}(D,w)^2)\);
bounding it by the maximum in (1) and all raw
square weights gives \(M^\eta K n^5/(P^2Q)\),
too large at the target small excess.

## 2. A fixed literal nonzero difference of the two closures

For any fixed actual \(m\ne0\), require \(w-w'=m\)
of the two true square records at the same exact
scalar score \(D\). Both actual primes divide
\(m\); thus choose them at divisor cost without
summing free prime bands. For each of \(O(P^2)\)
row pairs choose the first square in \(O(W^2)\)
ways. The second now has both its exact \(D\)
and its closure \(w'=w-m\) fixed; apply (1).
The resulting absolute upper is
\[
                         O(M^\eta n^5/(P^3Q^2)).             \tag{4}
\]
At \(B_4\) its ratio is at most
\(M^\eta P^2Q^2/n^{1+2\delta}\).
A global literal menu of \(J\) such nonzero
differences is negligible if
\(\log_n J+2a+2\beta<2\delta\) with margin.
It does not include the zero difference and is
not a menu chosen separately from the other
square or for each prime bank.

## 3. Matching the actual ordinary--square slope

If \(w\ne0\), set the genuine rational
\(\lambda=Q_{\square}/w\).
For any fixed exact nonzero \(D\) and fixed actual
\(\lambda\) there are divisor-many genuine
all-distinct squares. Indeed
\(E=s^2-t^2+wB=2Q_{\square}-wA\),
so the [true diagonal norm identity](true-rectangle-nonzero-diagonal-defect-window.md)
gives
\[
 \begin{split}
 4D &= w(w^2+3t^2+4k+6A\lambda-3A^2),\\
 t^2-(A-\lambda)^2
     &= \tfrac13(4D/w-w^2-4k-3\lambda^2).
 \end{split}                                                \tag{5}
\]
Writing \(L\) for the actual reduced denominator
of \(\lambda\), the first identity gives
\(w\mid4LD\), and all actual quantities and
denominators have polynomial height. At each
such \(w\), a nonzero right-hand side of the
second identity is a split difference-of-squares
norm after clearing the fixed \(L\)-denominator.
Divisors recover \(A,t\), then \(B=A-w\) and
\(s\) (at most two signs) from the true square
defect.

The exact zero right-hand side has **no
all-distinct lift**. Translate all coordinates
by \(-\lambda/2\); this sets the square defect
to zero while fixing \(w,s,t\). The translated
centers \(A',B'\) have \(t^2=(A')^2\) from
the zero right side and \(s^2=(B')^2\) from
zero square defect. The two translated
diagonals therefore share the root
\((A'+B')/2\), which is also a repeated
actual root before translation. This argument
uses no sign of the translated coordinates.

Consequently two disjoint true squares with
the same nonzero score \(D\) and the same actual
\(\lambda\) have absolute total
\(O(M^\eta n^4/(P Q))\): expose the whole first
square in each named bank (\(W^2\) choices),
and use its true rational \(\lambda\) for the
divisor-size partner completion. More generally
one may give a short menu of actual partner
slopes **after the first whole square**,
multiplying by its size. A nonzero univariate
polynomial relation in the partner slope after
that first square is one such finite menu.
No global short list of the realized slopes is
needed for equality of the two actual slopes.
A heavy exact score fibre in the remaining
sector must genuinely spread across rational
slopes: modulo-\(p\) or modulo-\(q\) slope
agreement is not exact agreement and is not
claimed to yield this cut.

## 4. An actual fixed-cubic off-diagonal

Take the fixed polynomial \(f(x)=x^3+42512006x\),
\(p=5,q=11\), and the two actual ordered squares
\[
               (4394,4599,2788,3103),\qquad
               (4964,4734,3468,3128).
\]
The own \(p\)-rows are 4 and 3 with distinct unit
derivatives; the four \(q\) derivative classes
are distinct units. All contacts have exact
depth one on both axes, all eight positive roots
are distinct, and both actual scores are
\(D=446387700\). The two real closures are \(110\)
and \(-110\), with square defects \(12100\)
and \(-12100\), so both actual slopes are
\(110\), but their whole ordinary and square
defects are nonzero. The actual resultants are
\(155146345200\) and \(187881443200\).
This is a finite fixed-general-cubic fixture,
not a pure-cubic or asymptotic record example,
and no full original primitive predicate is
inferred. It checks simultaneous nonemptiness
of the literal-window, nonzero whole defect, and
shared-slope conditions.

[Exact regression](../experiments/true_two_square_closure_slope_checks.py)
checks the actual roots and valuations, equations
(1)/(5), and the zero-norm shared-root calculation.
