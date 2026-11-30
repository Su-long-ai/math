# Two fixed actual square rows support many distinct nearby true square primes

This starts from the original **exact weighted six-root scale** in the
[regular common-depth-two branch](depth-two-hexagon-mixed-cell-incidence.md).
It strengthens the [two-prime grid](deep-prime-square-intersection-carry-free-grids.md)
in two ways: the ordinary grid has power degree near \(n^{1/4}\), and one
fixed actual \(q\)-row, a second fixed actual \(q\)-row, and even one actual
root in the first row admit polynomially many distinct nearby marked
square primes on real intervening gaps. The new square contacts are not
claimed to occur inside the original cubic hexagons.

Work at \(M\asymp n^2\), \(P=n^\alpha\),
\(Q=n^b\), \(b=1/2+\beta\), \(0<\beta<1/2\).
Use the same real root input \(A\), \(n=|A|\), on a common nonzero-sign
piece in the depressed coordinates. Fixed affine coordinate constants
do not affect the exponent comparisons. The genuine six-root lower is
\(\mathcal H\ge n^{3+\varepsilon-o(1)}\), with
\(\varepsilon=\delta-\alpha-2\beta>0\) and fixed positive margins.
Every \(q\)-row at this step is light to \(n^{o(1)}n/Q\) when
restricted to the true usable root banks. All tiny losses below
can be taken smaller than the fixed positive margins.

## 1. Use the exposed pair count, with the true occupancy factor

Keep a fixed choice (from finitely many) of the two original \(q^2\)
contact slots in genuinely heavy cells. At a fixed \(q\), write
\[
  W_q=\sum_{\substack{\text{usable }q^2\text{ cells }r\\m_{q,r}>K}}
             m_{q,r}(m_{q,r}-1),
\]
where \(m_{q,r}\) is the actual population in the usable root bank.
We may allow distinct usable banks at each prime \(q\), provided
they all consist of actual roots from the same \(A\). The native
contact rows are noncritical for \(q\), and we delete their
\(x\equiv0\bmod q\) row if needed as in the source. If \(K\) was
defined using the untrimmed population, one may still restrict
to those cells and use \(m_{q,r}\) for their **actual usable**
populations here; the argument needs no lower bound on \(K\).

Expose the two true ordered nonzero \(q^2\) contacts of an exact
hexagon. The remaining \(q^2\) contact has prescribed **nonzero**
binary difference of cubic scores and hence has divisor-many
actual lifts. Then the original \(p\) attaches by the prime
divisors of a genuine nonzero own gap. Therefore
\[
                     \mathcal H\le n^{o(1)}\sum_q W_q^2.       \tag{1}
\]
This uses the true matching and binary scalar equality for the
upper; it does not assume independence of the two exposed
contacts and does not introduce a full \(P\) factor.

Dyadicize actual individual cell occupancies. For each dyadic
\(m\ge 1\), let \(U_{q,m}\) be the union of the usable cells
whose actual populations lie in \([m,2m)\), and let
\(N_{q,m}=|U_{q,m}|\). The corresponding portion of \(W_q\)
is \(O(m N_{q,m})\). Cauchy over the \(O(\log M)\) occupancy
bins and then pigeonholing over them, and over dyadic
\(N_{q,m}\), gives fixed \(m,N\) and a set of \(R\) primes such
that
\[
  N\le |U_{q,m}|<2N,\qquad
  R N^2m^2 \ge n^{3+\varepsilon-o(1)},\qquad
  m\le n^{o(1)} n/Q.                                         \tag{2}
\]
This choice does not assert that both original exposed contacts
were in the same dyadic occupancy bin in a given original tuple.
The double dyadic bound is on (1), which is all that is needed
for this actual-root structural consequence. In particular,
the \(m^2\) in (2) is **not** replaced by \(n\).

Choose \(0<\lambda<\varepsilon\), with fixed margin, divide
the prime band into \(O(n^\lambda)\) intervals, and keep one
with \(R'\gg R/n^\lambda\) primes. It follows that
\[
 R' N^2m^2 \ge n^{3+\varepsilon-\lambda-o(1)},\qquad
 R'N\ge n^{2b+\varepsilon-\lambda-o(1)}\gg n.                 \tag{3}
\]
For the second inequality bound \(N m^2\) by
\(n^{3-2b+o(1)}\) using \(N\le n\) and lightness.
The prime distance in this band is \(O(Q/n^\lambda)\).

## 2. Weighted bridge count and actual slope exclusion

For \(q,s\) among these \(R'\) primes set
\(E_{q,s}=|U_{q,m}\cap U_{s,m}|\). Cauchy on multiplicities
of actual vertices and (3), subtracting the diagonal, give
\[
                 \sum_{q\ne s} E_{q,s}\gg R'^2N^2/n .
\]
In each true intersection consider its incidence graph on
\(q^2,s^2\) cells. It is simple because \(q^2s^2>2M\) for
large \(n\) (or \(>C M\) with a fixed normalized-height constant).
There are \(O(N/m)\) vertices on each side. In particular some
nearby pair has average degree
\[
       \gg Nm/n\ \ge\ n^{(1+\varepsilon-\lambda-b)/2-o(1)}.   \tag{4}
\]
The same graph has the carry-free potential charts of the
preceding two-prime note. Formula (4) alone does not give a
short original cubic cycle on those two axes.

More importantly, count **all ordered genuine bridge pairs**
\((x,y)\) in a common \(s^2\) cell of the intersection; here
\(x\ne y\), so they lie in different \(q^2\) cells. For each
\((q,s)\) their count is
\(\sum_{v\text{ right}}\deg(v)(\deg(v)-1)\).
Cauchy over at most \(2N/m\) right vertices, then over the
ordered prime pairs, shows the total bridge count is
\[
    \gg \frac{m}{N}\frac{(R'^2 N^2/n)^2}{R'^2}
       -\sum_{q\ne s}E_{q,s}
    \ \gg\ R'^2 N^3m/n^2.                                  \tag{5}
\]
To justify the subtraction use the *actual* total
\(S=\sum E_{q,s}\): the quadratic term is \(\gg mS^2/(N R'^2)\),
so its ratio to \(S\) is \(\gg Nm/n\), a fixed power by (4).

One can keep legitimate well-separated **actual derivative
rows** among these bridges, not just distinct formal cells.
Let \(\mathscr D\) be any prescribed set of nonzero integer
coefficient pairs \((g,h)\) of polynomial height with
\(|g+h|<s^2\) on the band.
At fixed actual \(s^2\)-matched \(x\ne y\) in a usable cell,
\[
                          g f'(x)+h f'(y)\ne0.
\]
Indeed, if the integer were zero, reduction modulo \(s^2\)
would give \(g+h=0\) because \(f'(x)\) is a unit at \(s\).
Then \(f'(x)=f'(y)\) would give \(x^2=y^2\), impossible at
two distinct roots in the common nonzero-sign piece.
Hence a bridge that obeys
\(q\mid g f'(x)+h f'(y)\) has at most a bounded number
of band \(q\)'s for each such pair of coefficients.
Sum first over actual \(s\) and its actual nonzero within-cell
pairs, at a cost \(O(R'Nm)\). The lost bridge count is
\[
                           O(M^{o(1)}|\mathscr D|\,R'Nm).
\]
The ratio of (5) to \(R'Nm\) is
\(R' N^2/n^2\ge n^{2\beta+\varepsilon-\lambda-o(1)}\), again
by (3) and lightness. Thus one may forbid every nonzero
\((g,h)\) with
\[
   \max(|g|,|h|)
       \le n^{(2\beta+\varepsilon-\lambda)/2-\xi},             \tag{6}
\]
for a fixed positive margin \(\xi\) (and taking the range
smaller than \(Q^2/2\) if necessary).
In particular \(q\nmid f'(x)f'(y)\) and their true derivatives
are distinct modulo \(q\). One can separately forbid
\(q\mid x y\) by the same divisor bound on the nonzero
actual roots; this adds only \(O(R'Nm)\).
No \(q^2\) relation with a nonzero vector in (6) can hold
either, since it would imply the prohibited relation modulo
\(q\). This is an exclusion of genuinely short directions for
the **actual two cells** that will be anchored below.

## 3. Anchor two genuine rows and one real root while the prime moves

At a fixed \(q\), there are at most \(O(N^2/m^2)\) ordered
pairs of distinct usable \(q^2\) cells. Sum (5), with the
preceding negligible deletion, over the \(O(R'N^2/m^2)\)
ordered choices of \(q\) and the two cells.
Some **fixed** \(q\) and distinct fixed true rows \(r_1,r_2\)
therefore support
\[
                         \gg R' N m^3/n^2                  \tag{7}
\]
actual ordered transitions with a true secondary square label.
This is a count with its label \(s\); it is not just a count of
possible modular solutions for the pair of residues.

Fix these rows. At each distinct actual \(s\), all real
transitions \(x\in[r_1]_{q^2}, y\in[r_2]_{q^2}\)
with \(s^2\mid y-x\) have one and the same nonzero signed
ordinary difference \(h_s\): it is determined by
\(h_s\equiv r_2-r_1\bmod q^2\), \(s^2\mid h_s\)
in an interval of width \(2M<q^2s^2\).
Thus those transitions form a partial translation
\(y=x+h_s\), and there are at most \(2m\) of them.
Two different true \(s\)'s cannot have the same \(h_s\),
because their square product exceeds the height of a
nonzero gap. Dividing (7) by \(2m\), and using (3), gives
at least
\[
      \gg R'N m^2/n^2\ \ge\ n^{\varepsilon-\lambda-o(1)}     \tag{8}
\]
different secondary primes. Dividing (7) instead by the
\(O(m)\) choices of the actual root \(x\) in the first row
gives the **same** lower for a single fixed \(x\): it has
distinct actual mates \(y_s=x+h_s\), all in the second
fixed \(q^2\)-row, for that many distinct nearby true primes
\(s\). At each \(s\) there can be only one such mate
for this fixed \(x\).

The exact cofactor relation for these real mates is
\[
   h_s=s^2 k_s=r_2-r_1+q^2 j_s,\qquad
   s^2 k_s\equiv r_2-r_1\bmod q^2,\qquad
   |k_s|,\ |j_s|\ll 1+M/Q^2 .
\]
In particular \(|j_s-k_s|\ll 1+M/(Q^2n^\lambda)\)
by the proximity of the two true primes. This width by itself
is too large to supply a short integer menu at small
\(\varepsilon\); it does not pin the cofactor or assert
equidistribution of modular inverses on the real digit sets.

The structural conclusion used the genuine nonzero cubic
binary completion on the original family in (1), but after
that upper the bridge weights are ordinary actual root
incidences. Equations (7)–(8) do **not** imply that the two
selected cells are the chosen two contact slots of any one
original exact hexagon, nor that any original record retains
its full six roots and a second complete square matching.
Those additional weighted overlap assertions would be new.
