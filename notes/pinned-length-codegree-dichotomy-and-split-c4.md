# Actual codegree alternatives in pinned length graphs

In the
[clone-path reconstruction](clone-path-dictionary-voltage-compression.md#5-shorter-parameters-by-averaging-hashes-after-ordinary-cycle-extraction)
the hash modulus can be the **actual** dyadic path codegree
rather than the full degree. A large codegree instead gives
many real length \(C_4\)'s, with a different two-turn upper.
There is a genuine regular integer \(C_4\) witness of
nonzero score-rectangle defect, but its entire split
squareclass sector can be removed at the original sixth
scale. No bound for high codegree outside that sector is
claimed here.

Use the pure-cube depth-two scale and the fixed graph
index \(I=(p,q,z_A,z_B,i)\) as in the preceding notes.
Write \(D=z_B^3-z_A^3\ne0\), \(E_I\) for the canonical
true edges, \(V_*\asymp1+M/(P Q^2)\) and \(d=E_I/V_*\).
A high graph has \(d\ge n^{d_0}\) with
\(0<d_0<\delta-2a\). Clone and trim as before so all
degrees are comparable to \(d\) and there are
\(O(V_*)\) clones. The true selected original edge
records are fixed. Dye underlying \(B\)-lengths in the
same balanced red–blue manner, so each \(A\) clone has
\(\asymp d\) neighbours of each colour.

## 1. A dyadic actual path bin

For a red–blue pair of **actual \(B\) clones** \(x,y\),
let \(c(x,y)\) be its number of common \(A\) clones in
the fixed trimmed graph. It is at most \(C d\).
There are \(\asymp E_I d\) actual two-step red–blue paths
through \(A\) middles in total. Choose a dyadic bin
\([L_I,2L_I)\) of true codegrees carrying
\(\gg E_I d/\log M\) of them. This counts actual paths,
not all pairs of lengths for which a modular form solves.

Use independent local random matchings at the \(A\) clones
as in the hash proof, keeping only paths in this dyadic
bin. Each specified red–blue pair at a middle is selected
with probability \(\asymp1/d\). For a pair of \(B\) clones
the sum of the independent matching probabilities is
\(O(L_I/d)\le O(1)\), and the probability of obtaining at
least one edge in the bin is comparable to that sum.
Thus the simple effective graph has expected
\(\gg E_I/\log M\) edges after deduplication. The expected
loss due to equal true scores within one effective path
is \(O(E_I M^\eta/d)=o(E_I/\log M)\), as before.
The all-outcomes upper on support is \(O(E_I)\),
so with probability \(\gg1/\log M\) at least a constant
times \(E_I/\log M\) edges remain; the simultaneous
underlying-\(B\) length neighbour bound from Chernoff
still holds outside a negligible probability.

The effective average degree is now \(\gg d/\log M\)
and maximum \(O(d)\). For fixed sufficiently large
even \(m\) the unlifted Janzer argument still works,
with additional logarithmic factors only; the genuine
simple effective \(m\)-cycle count on these matchings
is \(\gg_m(d/\log M)^m\). The score and middle conflicts
are unchanged. On a chosen endpoint pair its **full** true
dictionary size is at most \(2L_I\), by the definition
of the bin in the original trimmed graph. Therefore
in the subsequent conditional hash averaging one can
take \(\ell_I\asymp_m\max(1,L_I)\), with constant large
enough for distinct grades and the fresh-edge union
bound. It is a fixed prime depending on the index;
no height or full degree constraint on \(\ell_I\)
is necessary. Dividing by the true matching selection
probability \(O_m(d^{-m})\) as before gives at least
\[
                  \gg M^{-\eta} d^{2m}/L_I^s               \tag{1}
\]
genuine projected cycles whose \(s\) chosen nonadjacent
\(A\)-holes are decoded without height loss. Here
\(s\le\lfloor(m-1)/2\rfloor\) and all logarithms
have been absorbed. Their upper is still
\(M^\eta\sum_{p,q,i,j}J_{p,q,i,j}^{m-s}\).
If a fixed fraction of the heavy true edge mass has
\(L_I\le n^\tau\), then at critical height the corresponding
global lower has exponent
\[
                   2+2a+2m(\delta-2a)-\tau s-o(1).
\]
With actual \(J_q\) upper exponents as in the clone note,
this brings the limiting conditional threshold to
\(4(\delta-2a)-\tau\) as \(s/m\) approaches \(1/2\).
In particular it is better if the actual codegree is
subpower. Such low codegree is **not** asserted generally.

## 2. High codegree produces genuine length C4s

If \(L_I\gg M^\eta\) with a fixed power margin, the chosen
dyadic bin supplies
\[
                         \gg M^{-\eta} E_I d L_I            \tag{2}
\]
ordered true length \(C_4\)'s with four distinct \(X\)
scores. To see this, among each red–blue \(B\)-pair
choose two distinct common \(A\) clones.
Internally equal-score paths cost only
\(O(E_I M^\eta)\) potential paths in the whole graph,
because each fixed exact \(X\) has divisor-many true
records. Discard pairs losing more than half their
paths in this way; this also removes only
\(O(E_I M^\eta)=o(E_I d/\log M)\) initial paths.
At each remaining row a fixed surviving path conflicts
in one of its two scores with \(O(M^\eta)\) other
paths: an actual edge of such a score determines its
middle, then the other edge to the given clone is
unique. This is negligible compared with \(L_I\).
The two common \(A\) clones necessarily have distinct
underlying lengths, since one underlying \(A\) length
has only one base edge to each underlying \(B\) length.
The two \(B\)'s have different underlying colours, so
are distinct. This proves (2) for actual original
cycles, with no matching or voltage loss.

Supply the two real \(A\)-turns of such a \(C_4\).
They give all four \(X\)'s. Each \(B\)-turn is recovered
from the nonzero difference of its two adjoining \(X\)'s:
\[
              X_1-X_2
                  =3h_B(v_1-v_2)(v_1+v_2+h_B).
\]
Factorization gives only divisor-many true \(B\) lengths
and actual chords, independently of \(D\). Now any edge
gives the genuine \(D\), and the original \(z\)'s and
prime labels attach as in voltage decoding. Thus the
upper on these \(C_4\)'s is
\(M^\eta\sum_{p,q,i,j}J_{p,q,i,j}^2\).
If a fixed fraction of the original heavy mass has
\(L_I>n^\tau\) and \(d\ge n^{d_0}\), (2) supplies
\[
        M^{-\eta}\mathcal H\,n^{d_0+\tau}
                    \ll M^\eta\sum_{p,q,i,j}J_{p,q,i,j}^2.   \tag{3}
\]
This is a separate high-codegree comparison, not a
proof that the right-hand side is sufficiently small.

## 3. The fixed square-ratio sector is below the sixth threshold

There is an arithmetic cut before any need to analyze
codegree. Choose the actual ordered pinned \(z_A,z_B\)
and their genuine \(q\), at cost \(O(n^2)\).
Set \(H_A=h_A/q^2,H_B=h_B/q^2\) and \(C=D/q^2\ne0\).
The integer \(\gcd(H_A,H_B)\) divides \(C\), because
each true cubic difference is an integer multiple of
its own actual length. Thus its magnitude has a fixed
divisor-sized menu.

For any supplied signed rational squareclass of
\(H_A/H_B\), divide out that gcd. The remaining
coprime absolute lengths have squarefree parts whose
product is the squarefree part of the supplied class,
so the allocation of prime factors between them
has divisor-many choices. The heights of all realized
classes are polynomial; unattained classes can be dropped.
At a fixed allocation and gcd \(d'\), the magnitudes are
\(d'e_1u^2,d'e_2v^2\), with signs prescribed up to
a fixed choice. The two independent square parameters
have \(O((M/Q^2)/(d'\sqrt{e_1e_2}))\) pairs.
Each genuine length pair has a nonzero binary center
norm as in the graph construction, and therefore
divisor-many lifts. Only after exposing these actual
roots does one attach \(p\) and its own row, by true
nonzero ordinary gaps. In particular a \(J\)-menu of
square classes for each real pinned \((z_A,z_B,q)\)
costs
\[
                 O_\eta(M^\eta J n^2 M/Q^2)
                         =O_\eta(M^\eta J n^{3-2\beta}).
\]
It is negligible against \(\mathcal H\) when
\(J\le n^{\delta-a-\xi}\) with a fixed margin.
In particular all equal signed squareclass pairs are
cheap. The following real geometric witness lies
entirely in that removable sector.

## 4. A genuine derivative-regular length C4 with nonzero defect

The
[exact split-norm regression](../experiments/pinned_length_c4_split_norm_checks.py)
takes \(p=5\), \(q=103\), the positive integers
\(a_1,a_2=11,31\) and \(b_1,b_2=7,17\), and
\(g=6q^2(\prod a_i\prod b_j)^2\). Put
\(h_{Ai}=g a_i^2,h_{Bj}=g b_j^2\) and choose
the true pinned roots \(z,z'=z+gc\) with \(c\) large.
Choose \(z\) odd, \(z\equiv1\) modulo each of the
four coefficients and \(z\equiv4\bmod5\).
Choose \(c\) odd, divisible by 3, congruent to
\(-1\bmod a_i\), \(1\bmod b_j\), and \(2\bmod5\).
For \(D=z'^3-z^3\), at edge \((i,j)\) put
\[
 K_{ij}=\frac{4D/g-g^2(a_i^6-b_j^6)}{3},\qquad
 S_A=\frac{K_{ij}+4}{4a_i},\qquad
 S_B=\frac{K_{ij}-4}{4b_j}.
\]
The choices make \(K\equiv4\bmod8\) and
\(K\equiv-4\bmod a_i,\ 4\bmod b_j\), so the
centers are even integers. The exact norm follows
by factoring
\((a_iS_A-b_jS_B)(a_iS_A+b_jS_B)=2(K_{ij}/2)\).
Thus \(u_X=(S_X+h_X)/2\), \(v_X=(S_X-h_X)/2\)
are genuine roots for large \(c\), with true score
\(X-Y=D\).

The actual three own \(p\)-rows are
\(4,4+2g,4+g\bmod5\), all different and
nonzero at \(q=103\), since \(g\equiv4\bmod5\).
For example modulo \(5\) one computes
\(K_{ij}\equiv3+4g\); substituting into the centers
gives the indicated true \(v_A,v_B,u\) rows.
The regression also verifies three distinct nonzero
\(q\)-derivatives and exact \(q\)-depth two on all
three original contacts in every edge, and distinct
actual roots (18 in the union, including both pinned
roots). Thus this is a genuine fixed-label length
\(C_4\), not a congruence model.

The exact \(A\) score is
\(X_{ij}=g^3 a_i^6/4+(3g/64)(K_{ij}+4)^2\).
Therefore
\[
 96(X_{11}+X_{22}-X_{12}-X_{21})
        =-g^5(a_1^6-a_2^6)(b_1^6-b_2^6)\ne0.
\]
Thus neither the true derivative separation nor
the exact fixed common shift makes such a length
\(C_4\) automatically score-balanced. As a
finite construction, it is not evidence of large
mean mass, and its same-squareclass edges are
already excluded by §3.
