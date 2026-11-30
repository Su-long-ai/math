# Forced real stationary rectangles with a new ordinary square contact

The common-depth-two six-root alternative forces exact compatibility
between **different stationary scores**, not only within one
high derivative-rank bin. A colour can retain the full ordinary
\(q^2\)-cell on one of its two derivative columns, both true
\(p\)-rows on that column, and ordinary \(q\) with both true
\(p\)-rows on the other. Polynomially many distinct levels
in a surviving colour then give true rectangles and additional
nonzero actual \(q^2\)-strides. This does not assert a second
independent large prime, a complete two-column \(q^2\) match,
or a conic selector.

Use the
[stationary triple formulation](stationary-score-triangle-derivative-rank.md)
and the original true labels
\[
 M\asymp n^2,\qquad P=n^a,\qquad Q=n^{1/2+\beta},\qquad
 \mathcal H\gg M^{-\eta}T/(nP Q^2),\qquad T\ge n^{5+\delta}.
\]
The small exponents can be chosen with the extra strict margin
\(3a+4\beta<\delta\). Work with six-distinct true
hexagons at common \(q^2\) depth, after the regular derivative
deletion. All comparisons are in the same normalized
actual root coordinates; a fixed affine depression of a
fixed integer cubic only affects the constant in the height.
Divisor losses below may always be taken smaller than the
fixed saving.

## 1. Actual stationary levels and colour choices

One original labelled hexagon gives two ordered stationary
triples at one common exact level \(W\):
\[
 \begin{split}
 A&=(z_A,u_A;v_A),\qquad B=(z_B,u_B;v_B),\\
 W&=f(z_A)+f(u_A)-f(v_A)=f(z_B)+f(u_B)-f(v_B).
 \end{split}
\]
Their original three \(q^2\)-matches are \(z_A\leftrightarrow z_B\),
\(u_A\leftrightarrow v_A\), \(u_B\leftrightarrow v_B\); their
three \(p\)-matches are \(z_A\leftrightarrow v_A\),
\(z_B\leftrightarrow v_B\), \(u_A\leftrightarrow u_B\).
Denote the true \(q^2\) cells of the first and second \(q\)
contacts by \(r,j\) respectively. Label the third contact
only by its true ordinary row \(b'\bmod q\). The native
derivatives of \(j\bmod q\) and \(b'\) are distinct.
The \(p\) labels retain \(i=u_A=u_B\bmod p\), along with
\(h_A=z_A=v_A\bmod p\) and \(h_B=z_B=v_B\bmod p\).

For each \(q\) write \(m_c=|A_{\rm input}\cap[c]_{q^2}|\),
and write \(m_{r,h}\) for the population further in
the true \(p\)-row \(h\). These are populations on the
same actual input, which upper bound all retained sets.
Cyclically orient each original hexagon so the ordinary
\(q^2\)-cell \(r\) of its distinguished \(z\)-pair is
one of the least populated of its three cells. Such
an orientation is always possible by following the
alternating even cycle, and there are only boundedly
many role choices (for counting, use their finite union or
a canonical orientation). The resulting labelled count
is still \(\gg\mathcal H\) up to a fixed factor, and
the full second cell always satisfies \(m_j\ge m_r\).
A colour is
\[
                   \mathcal C=(p,q,r,i,j,b',h_A,h_B).
\]
The exact levels \(W\) are not included in the colour.

Let \(N_{\mathcal C}(W)\) count the original retained actual
pairs at that colour and exact level; we only need an upper,
so additional original filters can be kept. At fixed \(W\),
the actual \(z\)-root in either column determines the exact
nonzero opposite binary score of its \(u,v\) pair.
The standard divisor bound leaves \(O(M^\eta)\) such pairs.
Consequently
\[
 N_{\mathcal C}(W)\le B_{\mathcal C},\qquad
 B_{\mathcal C}:=C_\eta M^\eta m_{r,h_A}m_{r,h_B},
\]
with \(C_\eta\) large enough for the uniform binary bound.
A complete true \(u,v\)-chord fixed in either column also
permits at most \(B_{\mathcal C}\) entries **summed over all
levels**: choose the \(z\) of its own column, which now
fixes \(W\), and use the same binary bound on the other
column. This bound is on forbidding one exact ordered
chord, not on forbidding a single endpoint of it.

## 2. The full colour budget and the coupled extraction

At fixed \(p,q,r,i\), summing over \(h_A,h_B\) gives
\(m_r^2\). The count of possible \(j\) with
\(m_j\ge m_r>0\), multiplied by \(m_r^2\), is at most
\(m_r\sum_jm_j\le nm_r\). There are \(O(Q)\)
ordinary choices for \(b'\) and \(\sum_rm_r\le n\)
at each \(q\). Sum \(i\) and both prime bands. Thus over
all nonempty colours the **one-level or one-fixed-chord**
capacity is
\[
 \sum_{\mathcal C}B_{\mathcal C}
       \ll M^\eta P^2 Q^2 n^2 .
\]
In particular including \(h_A,h_B\) costs no extra powers
of \(P\). Refining **both** contact columns to full
square cells instead gives a substantially worse estimate
by this argument.

Write \(N_{\mathcal C}=\sum_W N_{\mathcal C}(W)\).
For sufficiently small \(\xi>0\), delete every colour
with \(N_{\mathcal C}\le n^\xi B_{\mathcal C}\).
Their combined count is \(o(\mathcal H)\): the displayed
upper is \(n^{3+2a+2\beta+\xi+o(1)}\), whereas the
true forced lower is \(n^{3+\delta-a-2\beta-o(1)}\).
For each surviving colour, greedily choose genuine pairs
at distinct exact levels, requiring that no complete
\(u,v\)-chord repeat in either column across the levels.
Each previously chosen pair forbids at most
\(3B_{\mathcal C}\) entries (one old level and two old
chords). Hence one can select \(\gg n^\xi\) rows of
distinct levels and pairwise distinct complete chords
in both columns. For a fixed number \(s\) of levels
one in fact has \(\gg_s\sum_{\mathcal C}N_{\mathcal C}^s\)
ordered selections after the removal.

## 3. What the resulting true rectangle enforces

Take two of these levels \(W_1\ne W_2\), with their four
actual stationary triples \(A_1,B_1,A_2,B_2\).
Each row is an original six-distinct derivative-separated
hexagon. Exact subtraction gives
\[
 F(A_1)-F(A_2)=F(B_1)-F(B_2)=W_1-W_2\ne0,\qquad
 F(z,u;v)=f(z)+f(u)-f(v).
\]
The full column has \(A_1\equiv A_2\) coordinatewise
modulo \(p q^2\); in the coarse column
\(z_{B_1}\equiv z_{B_2}\bmod p q^2\), and its \(u\)-
and \(v\)-roots agree correspondingly modulo \(pq\).
The common exact difference \(W_1-W_2\) is therefore an
integer multiple of \(p q^2\).

The ordered true \(u,v\)-chord of \(A_1\) is different
from that of \(A_2\), so at least one of the two new
aligned \(u\)- or \(v\)-gaps in that column is genuinely
nonzero and divisible by \(p q^2\). Equivalently there
are at least three distinct actual roots among these
two chords, in the same actual \(q^2\) cell. This is a
new matching across exact levels, not a matching of
identical actual pairs. Across the two original rows
individual endpoints may still coincide; neither full
twelve-distinctness nor a second square modulus follows.
Nor does exact subtraction give a bounded list of
numerical secant-conics at a given true anchor.
