# True rainbow completion cycles at one native-square owner

A further consequence of the
[same-native gluing](same-native-prime-shared-anchor-fourth-surplus.md)
is an actual long cycle whose **complete list of long
native chords** has distinct roots. The alternating sum
is exact, and the erased real owners and all mates are
recovered at divisor cost from the long chords alone.
The necessary cycle length can depend on the fixed
excess. This does not supply a generic fourth-moment
upper, nor guarantee an eight-root output.

## 1. True states and pruning adjacent repeated colors

Use the same source at \(M\asymp n^2\),
\(Q=n^{1/2+\beta}\), with actual native-square label
\(r\asymp Q\), light cap \(\mu\ll M^\eta n/Q\),
and source mass \(H\gg M^{-\eta}n^{3+\varepsilon}\)
for a fixed \(\varepsilon>0\).
Use the common nonzero-sign injective root piece of
the depressed cubic \(f(X)=X^3+kX\).
A true record in a state \(X=(p,r;x,u)\) has
six distinct roots and
\[
 \begin{split}
 f(x)+f(c)+f(v)&=f(y)+f(u)+f(d),\\
 r^2&\mid x-y,\ u-c,\ v-d,\qquad
 p\mid x-u,\ y-v,\ c-d .
 \end{split}
\]
The gaps used to attach labels are all genuine nonzero
gaps. The state score \(D=f(x)-f(u)\ne0\) is exact.
In that state make a graph between actual mates \(y\)
in \(x\)'s \(r^2\) row and actual mates \(c\) in \(u\)'s
\(r^2\) row. Its edge \((y,c)\) has a genuine completion
\((v,d)\) with exact score
\[
                   V=f(v)-f(d)=f(y)-f(c)-D .                \tag{1}
\]

First assign all roots six disjoint role colors, one
for each position. A random coloring retains a fixed
fraction of the original weighted mass in expectation,
and hence one fixed coloring does so. The same actual
root then cannot repeat in distinct positions anywhere.
Keep all these assigned colors fixed throughout.

At cost \(O(M^\eta n^2\mu^2)\) in source mass, remove
all remaining records participating in a pair at one
state with the same \(y\), different \(c,c'\), and
one repeated actual completion root in the same role.
For example, fixed shared \(v\) gives
\[
                       f(c)-f(d)=f(c')-f(d') .
\]
The score is nonzero since \(c\ne d\) and \(f\) is
injective. Choose actual \(c,d\) in \(n^2\) ways; the
matched \((c',d')\) is divisor-thin at that exact score.
The native \(r\) is determined up to divisors by the
nonzero gap \(c-c'\). Choose the shared \(v\) in \(d\)'s
true native-square cell and \(u\) in \(c\)'s cell,
each at cost \(\mu\). Then
\[
                 f(x)-f(y)=f(u)+f(d)-f(c)-f(v)
\]
is a prescribed nonzero binary score in a genuine
record, fixing \((x,y)\) at divisor cost, and \(p\)
attaches from \(x-u\ne0\).
If the shared completion root is \(d\) instead,
\(f(c)+f(v)=f(c')+f(v')\); choose \(c,v\) and
complete by the same-sign binary sum divisor bound,
then choose \(d,u\) and complete \(x,y\) as above.
The possibly zero prescribed sum is harmless:
\(f(c)+f(v)=(c+v)(c^2-cv+v^2+k)\), and the
zero case is a definite quadratic norm at a nonzero
level on the common-sign nonzero root piece.
The same two estimates for shared \(c\), different
\(y,y'\), use \(f(y)+f(d)\) or \(f(y)-f(v)\)
fixed, attach \(r\) from \(y-y'\), and complete
\((c,u)\) from their exact nonzero difference.
No count here charges a separate full \(p\) or \(r\) band.

The number of edges removed is bounded by twice
the count of these genuine coinciding pairs.
As \(n^2\mu^2\ll M^\eta n^4/Q^2
\le M^\eta n^3\), this is negligible against \(H\)
with strict slack. Multiple completions at fixed \(y,c\)
cost at most \(M^\eta\) by (1) and its actual nonzero
binary score. Select one representative per edge.
The resulting simple state graphs have total
\(M^{-\eta}H\) edges up to harmless constants.
At any vertex all incident edges now have distinct
actual completion \(v\)'s and distinct \(d\)'s.
Their actual scores \(V\) are also distinct at that
vertex by (1) and injectivity.

## 2. Extract and recover the real cycles

Apply [Oliver Janzer, Theorem 3.1](https://arxiv.org/abs/2006.01062):
for a fixed \(k\ge2\), an \(N\)-vertex graph with
at least \(C_{k,s}N^{1+1/k}\) edges has a genuine simple
\(2k\)-cycle avoiding any specified symmetric vertex
and edge conflicts with local bound \(s\) of that
theorem. Declare conflicting edges to be those sharing
any actual same-role completion root \(v\) or \(d\),
or the exact score \(V\). At any vertex at most three
incident edges conflict with a given edge.
Also declare a vertex pair \((y,c)\) forbidden when
\(f(y)-f(c)=D\), a symmetric rule between the two
parts with local bound one by injectivity.
These relations satisfy exactly Janzer's hypotheses;
the result is stronger than applying a single-color
rainbow lemma to the ordered pair \((v,d)\).

There are \(O(M^\eta n^2 Q)\) states, since \(p\)
genuinely attaches from \(x-u\).
Each has at most \(2\mu\) vertices.
Choose \(k\) fixed so that
\((1/2-\beta)/k<\varepsilon\), with losses smaller
than the strict remaining margin. The total budget of
graphs below \(C_{k,3}(2\mu)^{1+1/k}\) is
\[
                   M^\eta n^3(n/Q)^{1/k}=o(H).
\]
Greedily extract edge-disjoint good \(2k\)-cycles
within each state until that threshold is reached.
Across all states this gives \(M^{-\eta}H\) cycles
up to fixed factors depending on \(k\).

Write the ordered edges as
\[
        (y_i,c_i),\ (y_{i+1},c_i),\qquad
                   i=1,\ldots,k,\quad y_{k+1}=y_1 .
\]
The alternating sum of their long scores \(V\)
vanishes exactly by (1). Their \(4k\) actual
long completion roots are all distinct, all long
gaps are genuinely divisible by the same \(r^2\),
and all long scores are distinct.
Every proper contiguous alternating subtotal is
nonzero: an even path subtotal is the difference
of two distinct real mate scores on one side;
an odd path subtotal is, up to sign,
\(f(y)-f(c)-D\), excluded by the vertex conflicts.
This does not forbid every arbitrary noncontiguous
partial subtotal.

The record multiplicity after erasure is divisor-size
using only the ordered long output. The differences of
the first two long scores and the next adjacent pair
first recover the actual ordered pair \(y_1,y_2\) and
then the actual ordered pair \(c_1,c_2\), respectively:
their real binary differences are nonzero by simplicity.
Once one \(y,c\) edge is known, (1) recovers \(D\)
exactly. Traverse the cycle: every other real mate
has its exact \(f\)-value prescribed by a known
incident edge, hence is unique by injectivity.
The erased original owners \((x,u)\) then come from
their exact nonzero binary score \(D\);
\(r\) attaches from a long native gap, and \(p\)
from \(x-u\). Fixed rotations, signs and reversals
cost at most constants depending on \(k\).
This proves \(\gg M^{-\eta}H\) de-duplicated
ordered long outputs under the stated source
hypothesis. The additional cycle geometry is real;
its count is not a contradiction to the available
high scalar moments, and the generic \(k=2\) output
does not follow for a small excess.
