# In the critical low-fold model, many true square defects survive at raw AND score zero

**PROVED implication, not a scalar upper.** Fix an integral cubic
\(f(x)=ax^3+bx^2+cx+e\), \(a\ne0\), and suppose
\[
 |X|=n,\quad X\subset[-M,M]\cap\mathbb Z,\quad M=n^{2+o(1)},\quad
 |k f(X)|\le n^{2+o(1)}\quad\text{for every fixed }k.
\]
This is the [extracted near-sixth model](original-short-bohr-rank-and-single-log-eighth-saving.md#3-back-to-the-full-unrestricted-scalar-moment),
not an assumption available from an arbitrary \(n^{5+\delta}\) excess.
Let \(R=n^{\beta+o(1)}\), \(0<\beta<1\) fixed. For each fixed
\(\epsilon>0\) there is a fixed \(s\) such that for
\(\ge (M/R)n^{-o(1)}\) distinct integers \(D\le 2M/R\),
each of size \(D=(M/R)n^{o(1)}\), there are
\[
 \boxed{\ \ge Rn^{-\epsilon}\ \text{distinct nonzero values of }
          \Delta_2\in D\mathbb Z,\quad
                         \Delta_1=\Delta f=0.\ }                     \tag{1}
\]
Every such reading uses a signed word on **one selected table**
of genuine positive chords \(x-y=Dp\), one chord per participating
prime \(p\in[R,2R]\); each sign uses \(s\) chords.
Here \(\Delta_j\) denotes the corresponding signed sum of
\(x^j-y^j\), and similarly for \(f\). Equivalently these are
two genuine \(2s\)-term root words. They are **not** claimed
to be original octets. Across the tables there are at least
\(n^{2-\epsilon-o(1)}\) different readings, with the extra
information about **all underlying gaps** in each word.

## 1. Three-coordinate growth on one cofactor

Put
\[
       B_D=\{(p,p(x+y),(f(x)-f(y))/D): x-y=Dp\}
\]
for one selected chord per prime, and \(m=|B_D|\).
For every \(\lambda>0\), some fixed \(u\) gives
\[
                   |u(B_D-B_D)|\ge m^3 n^{-\lambda}                 \tag{2}
\]
for all nonempty tables and large \(n\).
All vectors are divisible in every coordinate by the indicated
prime. Consider a rational linear hyperplane. After dividing by
\(p\) its equation reads
\[
      A+B(x+y)+C\big[a(x^2+xy+y^2)+b(x+y)+c\big]=0 .
\]
If \(C\ne0\), at most \(n^{o(1)}\) pairs with distinct keys lie
there. For this count, if necessary replace the coefficients by
a polynomial-height rational solution retaining \(C\ne0\).
Indeed set \(C=1\) and solve for \(A,B\) by a maximal independent
subsystem; all entry heights are polynomial. Completing squares in
\(3(x+y)^2+(x-y)^2\) after a linear correction of \(x+y\)
gives the fixed positive definite norm count
[used here](original-zero-raw-four-chords.md#4-true-slopes-and-translated-curves)
after clearing polynomial-height denominators.
The case \(C=0\) can only capture a common sum, or no point.

If no common sum occurs on more than half of the table and
\(m>n^{\lambda/3}\), at least \(m/2\) primes lie outside any
hyperplane for large \(n\). Apply (2) of the
[prime-vector proof](../notes/original-prime-vector-flag.md#2-the-weakest-directional-count-in-fixed-dimension)
with parameter \(n\) in place of \(R\), at loss \(\lambda/2\).
For smaller \(m\) the bound is trivial.
If a common sum occurs on more than half of the table, the
first and third coordinates there are \((p,cp+c'p^3)\)
for constants depending on the common sum and on \(D,f\),
with \(c'=aD^2/4\ne0\) (here \(c\) is a local placeholder).
Three-term sums of \((p,p^3)\) have multiplicity \(n^{o(1)}\):
for positive \(p,q,r\),
\[
              (p+q+r)^3-p^3-q^3-r^3=3(p+q)(q+r)(r+p),
\]
and the three pair sums determine the triple. Subtracting
one fixed three-term sum and padding proves (2) in that case too.

## 2. Supply and multiplicity in physical score space

Write \(L=n^{o(1)}\) for changing subpower losses, and put
\(S=f(X)\). We can enlarge \(M\) to at least \(n^2\).
There are at least \(n^2/L\) incidences
\(x-y=Dp>0,\ R\le p\le2R\) with \(p\) prime by Cauchy
in raw residues modulo each \(p\), subtracting the diagonal since
\(R\ll n^{1-\eta}\) for a fixed \(\eta>0\).
Each raw gap is counted for divisor-many primes.
The [true repeated-gap factorization (3)](original-zero-raw-four-chords.md)
bounds the sum of squared raw multiplicities by
\[
             2n^2+L|2S-2S|\le Ln^2 .
\]
Here and below \(|jS-jS|\le Ln^2\) for every fixed \(j\):
\(|jS|\le Ln^2\), and \(|jS|\ge n^2/L\) for \(j\ge2\)
by the true cubic fourth-moment bound and Cauchy, so use
\(|jS-jS|\le |2jS|^2/|jS|\) for \(j\ge2\) and pad as needed.
Consequently Cauchy leaves at least \(n^2/L\) distinct
\((D,p)\) after retaining just one real chord per pair.
Each table has size \(O(R)\) and \(D\le 2M/R\), so there are
\(\ge (M/R)/L\) tables of size at least \(R/L\), after possibly
increasing \(L\). We may require \(D\ge M/(RL)\), losing
a negligible fraction by increasing \(L\) again.

Use the order \(u\) from (2), fixing \(0<\lambda<\min(\epsilon,\beta)/3\).
Among the selected tables we may also require
\[
                       |(2uS-2uS)\cap D\mathbb Z|\le LR .
\]
Indeed the sum of the left-hand side over \(D\le2M/R\)
is at most \(Ln^2\) by separating zero and charging nonzero
integers to their divisors. Markov suffices, with another
increase of \(L\). No assertion about a typical modulus
surviving arbitrary subpower thinning is needed.

On \(u(B_D-B_D)\) the first coordinate has \(O_u(R)\) choices,
and the last, after restoring \(D\), has at most \(LR\) choices
by the last bound. By (2), one common first and last reading
therefore leaves at least \(Rn^{-\lambda}/L\) different second
readings. Subtract one **actual** representative and discard
zero. Restore \(D\) in every coordinate, noting
\(Dp(x+y)=x^2-y^2\). This proves (1) with \(s=2u\).
The count across different tables follows by charging only
nonzero true square readings to their divisors.

**Boundary and next test.** These are genuinely different square
readings with the same **integer** raw and cubic-score readings.
A common nonzero translation \(h\) of every root of each word would
turn them into different score readings via
\(\Delta f(\cdot+h)=3ah\Delta_2\). No such common translation
staying in the original alphabet has been supplied. Even if
available, the stock would still have to be compared to the
correct scalar budget, not simply counted as an excess.
The next falsifiable question is whether the common prime/chord
structure enforces a further independent reading on that same
budget or localizes the repeated-table exception.

[Finite ledger](../experiments/original_prime_vector_flag.py)
