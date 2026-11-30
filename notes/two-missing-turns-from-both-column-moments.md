# Two missing actual turns recovered from both column moments

This uses the **two** square voltages and the common cubic
voltage of the [true pinned length cycles](pinned-length-graph-true-voltage-cycles.md).
A real cycle can now be recovered from \(k-2\) of its \(A\)-turns,
with at most \(O(M^\eta n/P)\) extra choices, rather than from
\(k-1\) true \(A\)-turns. Thus the aggregate upper is
\[
              O_{k,\eta}\left(M^\eta\,\frac nP
                                          \sum_q J_q^{k-2}\right),
 \tag{1}
\]
where \(J_q\) is the true ordinary turn population from the
length-cycle note. This improves that note on each large-\(J_q\)
range. It is still not a full comparison with the projected
lower for a general small eighth-moment excess.

Work on the positive pure-cube depth-two branch, with
\(k\ge6\) fixed, real \(p\)-light caps and distinct underlying
signed lengths on each side. The chosen cycles have pairwise
distinct exact A cubic scores, one fixed nonzero shift
\(D=X-Y=z_B^3-z_A^3\), and both columns' exact alternating
square and cubic balances. In the signed cycle order label
the A vertices \(A_j\), with B vertices \(B_{j-1},B_j\)
on its two sides, and choose \(+\) for the edge on the
left of each A vertex and \(-\) for the edge on its right.
Then edge signs are opposite at every B vertex as well.

## 1. Choose two actual holes without a length resonance

Let \(h_j\) denote the actual signed length at \(B_j\).
If the A-turn at \(A_j\) is omitted, the two unknown B
chords incident to it give weights \(+h_{j-1},-h_j\)
in their column moments. Define
\(\Delta_j=h_{j-1}-h_j\ne0\), by distinct underlying
B lengths. The three A positions \(1,3,5\) are pairwise
nonadjacent for \(k\ge6\). Their \(\Delta\)'s cannot
have every pair sum zero: this would give all three
zero in characteristic zero. Thus one of these
three choices of two omitted A vertices gives four
distinct boundary B positions with
\[
            A_{\rm tot}=h_{j-1}-h_j+h_{l-1}-h_l\ne0 .
 \tag{2}
\]
We may encode that bounded choice in the cyclic record.
This resonance exclusion is a consequence of **actual**
length distinctness and cyclic order, not a geometric
assumption on an arbitrary list of coefficients.

Supply all the other, true ordered A-turns. Every B
turn between two supplied A-turns is recovered up
to divisor multiplicity from the nonzero difference
of the two known adjoining A scores:
\(Y_+-Y_-=X_+-X_-\), and at a fixed true B length this
factors as in the length-cycle note. Since \(k\ge6\),
there is at least one such fully recoverable B-turn.
One of its real edges determines \(D\), then the
actual pair \(z_A,z_B\) by the nonzero binary cubic
difference, and \(p,q\) by the actual contact gaps.
Their sizes and divisor multiplicities are fixed-band
ones as before; in particular no free \(P\) or \(Q\)
factor is introduced.

At each of the four boundary B vertices with one
unknown chord, the other B chord now has a **known
nonzero exact score**, from its supplied adjoining
A chord minus \(D\). It therefore has divisor-many
actual lifts; each pins its own true B length \(h\).
The unknown boundary mate uses that very same true
length. Its only free coordinate is its actual
ordinary center \(s=2v+h\). Its \(v\) lies in the
fixed actual \(p\)-row of \(z_B\), so any one center
has a range of at most \(O(M^\eta n/P)\) *actual*
choices, even if one chooses not to use its mate in
the pool. The four signed coefficient weights
\(a_i=\pm h_i\) and the corresponding boundary
positions are now known. Retain only (2), which was
guaranteed in at least one choice of holes.

## 2. An exact linear and quadratic completion

The exact square score of a chord of length \(h\)
and center \(s\) is \(h s\); its cubic score is
\((h^3+3h s^2)/4\).
After subtracting all known B-chord contributions
and the fixed \(h_i^3/4\) terms, the **four**
unknown centers obey
\[
                     \sum_{i=1}^4 a_i s_i=C,\qquad
                     \sum_{i=1}^4 a_i s_i^2=D_2
 \tag{3}
\]
for known rational constants of polynomial height.
In occupied cases the right sides are integers.
Choose one index, say 4, with
\(B_0=a_1+a_2+a_3\ne0\). Such an index always exists:
if all sums excluding one were zero, the four
nonzero weights would all equal \(A_{\rm tot}\),
which is impossible. For any given actual
\(s_4=u\), the remaining three centers obey moments
\(C_0=C-a_4u,\ D_0=D_2-a_4u^2\).
The exact norm identity is
\[
 \sum_{1\le i<j\le3} a_i a_j(s_i-s_j)^2
        =B_0 D_0-C_0^2
        =B_0D_2-C^2+2C a_4u-a_4 A_{\rm tot}u^2 .
 \tag{4}
\]
As a binary quadratic in \(s_1-s_3,s_2-s_3\)
its matrix determinant is \(a_1a_2a_3 B_0\ne0\).
For nonzero right side, the uniform binary norm
gives \(O(M^\eta)\) true lifts of the two differences,
whether definite, indefinite, or split. The linear
equation with \(B_0\ne0\) then pins \(s_3\).
Summing the range of actual \(u\) costs
\(O(M^\eta n/P)\).

There are at most two \(u\)'s giving zero on the
right of (4), since \(-a_4 A_{\rm tot}\ne0\).
For each the homogeneous binary quadratic is either
anisotropic or its zero locus is the union of two
rational lines (over \(\mathbb Q\)); the recovered
\(s_3\) is an affine linear function of the two
differences. On each possible line, some actual
center coordinate is nonconstant, so the actual
\(p\)-row cap on that center gives \(O(M^\eta n/P)\)
lifts for the zero-norm branch also. Thus a zero
norm is not treated as a divisor equation with
right side zero.

The four missing actual B-chords now fix both exact
cubic scores of each missing A-turn by adding the
known \(D\). Their opposite true binary differences
are nonzero and have divisor-many lifts. All endpoint
details, the two omitted A lengths, and remaining
original labels are recovered. This proves (1):
there are at most \(J_q^{k-2}\) ordered choices of
the supplied turn records, at most three choices of
holes, and the entire reconstruction above is
\(O(M^\eta n/P)\) after the supplied turns.

This use of the B-column square balance is genuine.
With only the common cubic balance, (3) would be
one quadratic in four independent actual centers.
The proof also uses nonadjacent holes; an adjacent
pair would introduce an entirely unanchored middle
B length. The improvement factor over the earlier
one-sided upper for a fixed \(q\) is \(P J_q/n\).
Neither this improvement nor a large ordinary
energy lower alone meets the generic small-excess
cycle comparison.
