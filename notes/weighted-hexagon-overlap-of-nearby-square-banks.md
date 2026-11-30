# Weighted true hexagon overlap across two nearby square-prime banks

The ordinary bridge in the
[anchored row extraction](anchored-rows-with-many-true-secondary-square-primes.md)
did not necessarily have an exact scalar witness. The following
positive-kernel argument, starting from the same original weighted
depth-two count, gives an actual six-distinct score-zero hexagon
with its native \(s^2,p\) matchings, with three regular and distinct
native \(s\)-derivative rows, and with **one** of its native \(s^2\)
contacts lying in two distinct usable \(q^2\) cells of a second nearby
prime \(q\). Both ends of that contact have polynomially many genuine
\(q^2\) mates in the original exact source. This does not give a second
complete square matching or ensure every extra filter on the original
extremal subfamily.

Use normalized \(f(T)=T^3+kT\) on an actual injective common
nonzero-sign tail, with bounded polynomial heights. Set
\[
 M\asymp n^2,\quad P=n^a,\quad Q=n^b,\quad b=1/2+\beta,
 \quad \mathcal H_0\ge n^{3+\varepsilon-o(1)},\quad
 \varepsilon=\delta-a-2\beta>0 .
\]
Here \(\mathcal H_0\) is the original **actual weighted count**
(sum of labelled tuple incidences, not score-bin capacity).
The usual fixed-power band and true lightness assumptions are
\(\mu\ll M^\eta n/Q\) for the usable ordinary \(s\)-row
populations and \(W\ll M^\eta n^2/Q\) for the actual ordered
nonzero \(s^2\)-contact bank. Each of the three root-pair slots
uses only a subset of that same usable bank, with noncritical
native \(s\)-cells, and there is a genuine three-edge \(p\)-matching
with nonzero gaps. Any optional bounded multiplicities can be
absorbed into the same \(M^\eta\) losses; use counting weights
for source records, not arbitrary fitted Fourier weights.

For the nearby-band claim choose a fixed \(\lambda>0\) such that
\[
  2\lambda<\varepsilon,\qquad
  a+3\lambda<2\beta+2\varepsilon,\qquad a<b .
                                                               \tag{1}
\]
These hold with margins in the small \(a,\beta\) regime.
The second inequality is used for genuine six-distinctness.
All small divisor losses used below are chosen after the margins.

## 1. Dyadicize actual endpoint witness degrees, not ambient capacities

Fix an oriented genuine first native square contact \(x^+,y^-\)
of an original hexagon, by finitely many role choices. For each
native prime \(s\) let \(h_{s,+}(x)\) be the number of original
records with its plus endpoint \(x\) in this slot; define
\(h_{s,-}(y)\) analogously. These degrees include the real own
prime labels and exact cubic equality. Uniformly
\[
                      h_{s,\pm}\ll M^\eta\mu W.                \tag{2}
\]
Indeed, choose the first other endpoint from its actual light
\(s\)-row, expose another genuine \(s^2\) contact, complete the
remaining nonzero score by binary divisors, and attach the own
prime from a true exposed nonzero gap. No independent full
\(P\) cost is required in (2).

Dyadicize **these original degrees** at the two endpoints of
the original records, retaining at least a logarithmic fraction
of the weight. Write \(d_+,d_-\) for the selected bin lower
endpoints, and \(U_{s,\pm}\) for the actual root pools whose
original degrees lie in those respective bins. Dyadicize both
sizes \(|U_{s,\pm}|\) across \(s\), keeping actual records, so
\(N_\pm\le |U_{s,\pm}|<2N_\pm\) on the retained prime set.
Finally partition the native prime band into \(O(n^\lambda)\)
intervals and retain one with at least that fraction of the
remaining **actual source weight**. Call its selected prime
set \(\mathcal S\), its size \(R\), and its source count \(H\).
Thus
\[
 H\ge n^{3+\varepsilon-\lambda-o(1)},\quad
 \mathcal H_0\le n^{\lambda+o(1)}H,\quad R\ll Q .
\]
This uses no independence between native primes, roots, or sides.
By their definition using original degrees, both endpoint bins obey
\[
                   R N_\pm d_\pm \le \mathcal H_0.             \tag{3}
\]
On the other hand the retained source gives
\(H\ll R N_\pm d_\pm\), so (2) implies
\[
             N_\pm\gg M^{-\eta}H/(R\mu W)
                        \ge n^{b+\varepsilon-\lambda-o(1)}.
                                                               \tag{4}
\]
In particular \(N_\pm\gg P\).

Use \(U_s=U_{s,+}\cup U_{s,-}\) and let
\(t(x)=|\{q\in\mathcal S:x\in U_q\}|\) on the same input \(A\).
Set \(L_\pm\) to a sufficiently small constant times
\(H/(n d_\pm)\), rounded down. Both have a positive power
by (2), since \(\mu W\ll M^{2\eta}n^3/Q^2\).
Records with the designated endpoint of sign \(\pm\) at a
root of multiplicity \(t(x)<L_\pm\) cost at most
\(2 n L_\pm d_\pm\). Delete these, retaining a fixed positive
fraction of \(H\). The switching in orientation of a cubic
chord is always its genuine reversal; none of these operations
promotes a residue to a real root.

## 2. Positive semidefinite exact score completions retaining the p-cycle

At fixed \(s,p\) let \(G(\theta)\) be the matrix indexed by
the actual \(p\)-rows of the full usable native square-contact
bank (containing all the original complementary contacts).
Its \(i,j\) entry sums \(e(\theta(f(u)-f(v)))\) over the
actual ordered pairs \((u,v)\) of usable roots with
\(s^2\mid u-v\ne0\), \(u\equiv i\bmod p\), \(v\equiv j\bmod p\).
Both orientations are included, so it is Hermitian.
**No zero contact is included**; \(G\) need not be positive
semidefinite. Put \(B(\theta)=G(\theta)^2\). This is positive
semidefinite because it is the square of a Hermitian matrix.
It has nonnegative Fourier coefficients, all ordered pair
terms having coefficient 1. In particular the complement
of every original record is represented: if the first contact
starts in row \(i\) and ends in row \(j\), the two other contacts
give the true path from \(j\), through the third \(p\)-row,
back to \(i\).

For actual vertices \(x,y\in U_s\), set
\[
 K_{s,p}(x,y)=
  {\bf1}_{x\equiv y\ (s^2)}
    \int_{\mathbb T}
        e(\theta(f(x)-f(y)))
        B(\theta)_{\,i_p(y),\,i_p(x)}\,d\theta.                \tag{5}
\]
This is a positive semidefinite matrix on actual vertices.
Indeed the transpose of a Hermitian positive matrix is
positive, pullback from \(p\)-rows to roots preserves
positivity, the phase factors act by a unitary diagonal
conjugation, and keeping the separate \(s^2\) blocks
preserves positivity. Integrating also preserves it.
All entries are nonnegative reals by the exact Fourier
expansion. An entry with \(x\ne y\) counts true exact
three-contact score-zero tuples with the \(s^2,p\) cyclic
matchings, including possibly repeated actual roots and
additional derivative patterns. In particular the
cross-role \((x,y)\) of the retained source contributes.

The diagonal is controlled by the nonzero-chord
\(L^2\) bound, not by a count of zero contacts.
For each fixed \(s,p,i\),
\(\int |G_{ij}|^2\) is at most \(M^\eta\)
times the actual number of its ordered nonzero pairs:
a fixed nonzero binary score has divisor-many
representations. The \(i,i\) entry of \(G^2\) is its
squared row norm. In summing over \(p\) and actual
\(x\in U_{s,\pm}\), an ordered pair \((u,v)\) contributes
only if \(u\equiv x\bmod p\). If \(u\ne x\), the nonzero
actual gap \(u-x\) supplies only divisor-many \(p\)'s.
If \(u=x\), there is at most a full \(O(P)\) cost for
that pair, **not** \(P\) times the root pool size.
Thus
\[
        \sum_p\sum_{x\in U_{s,\pm}} K_{s,p}(x,x)
                  \ll M^\eta (N_\pm+P)W .                   \tag{6}
\]
This estimate uses the actual own-prime labels and does not
need a model of uniform \(p\)-rows.

## 3. Weighted Cauchy average on the real overlaps

Choose \(\gamma>0\) balancing
\(\gamma^2(N_++P)=\gamma^{-2}(N_-+P)\).
For \(q\ne s\) in \(\mathcal S\), let the actual nonnegative
vector on \(U_s\) be
\[
 v_{q,s}(x)=
  \frac{{\bf1}_{x\in U_q}}{\sqrt{t(x)}}
   \left(
   \gamma\,{\bf1}_{x\in U_{s,+},\,t(x)\ge L_+}
   +\gamma^{-1}\,{\bf1}_{x\in U_{s,-},\,t(x)\ge L_-}
   \right).
\]
Take value zero when \(t(x)=0\). This definition is sound
even when the two target pools overlap.
Positive semidefiniteness and Cauchy give
\[
 \sum_{q\ne s} v_{q,s}^{\mathsf T}K_{s,p} v_{q,s}
 \ \ge\ R^{-1}
   \left(\sum_{q\ne s} v_{q,s}\right)^{\mathsf T}
   K_{s,p}\left(\sum_{q\ne s} v_{q,s}\right).
\]
For \(x\in U_s\), the number of its surviving \(q\)-marks
in the sum is \(t(x)-1\): the known native \(s\) is excluded.
Thus a retained source contact \(x^+,y^-\) on the right
contributes at least a constant times
\(\sqrt{L_+ L_-}/R\), since the cross coefficient
\(\gamma\gamma^{-1}\) is exactly 1 and
\((t-1)/\sqrt t\gg\sqrt t\) for \(t\ge2\).
All other entries are nonnegative, whether or not those
tuples belonged to the original subset. After summing
\(s,p\) the lower bound is
\[
 \gg H\sqrt{L_+ L_-}/R
 \gg \frac{H^2\sqrt{N_+N_-}}{n\mathcal H_0}
 \ge n^{-\lambda-o(1)}\frac{H\sqrt{N_+N_-}}n .                \tag{7}
\]
In the second inequality use (3) and the true witness
degrees \(d_\pm\); replacing them by the ambient upper
(2) would introduce an unwarranted saturation condition.

For each root,
\(\sum_{q\ne s} {\bf1}_{x\in U_q}/t(x)\le1\).
The summed diagonal of the left side is consequently
at most twice the sum of (6) with coefficients
\(\gamma^2,\gamma^{-2}\), hence
\[
                    O(M^\eta R W \sqrt{N_+N_-})            \tag{8}
\]
by balancing and (4). This is strictly below (7) since
\(R W\ll M^\eta Q(n^2/Q)\) and
\(H/n^{3+\lambda}\ge n^{\varepsilon-2\lambda-o(1)}\).
The \(q=s\) terms were excluded before applying Cauchy,
not subtracted afterwards by an assumed diagonal estimate.

## 4. Remove repeated actual roots; exact scope of the output

For fixed \(s\), any tuple in the off-diagonal expansion
of (5) with a repeated root has two different
\(s^2\) contact slots sharing an endpoint, since each
of the three individual chords itself is nonzero.
At least one of those two slots is complementary.
Expose its entire actual ordered chord, then expose
the mate of the repeated endpoint in the other slot
in at most \(\mu\) actual choices. The third contact
has prescribed nonzero scalar score and is divisor-thin.
This covers opposite-sign as well as same-sign repetitions.
The total Fourier weight at fixed \(s\), ignoring
\(p,q\), is therefore \(O(M^\eta W\mu)\).
Allow a full \(P\) for the own label on these repeated
tuples, since an own gap could have become zero.

For fixed actual target endpoints, Cauchy over \(q\) and
the normalized \(1/\sqrt{t}\) weights give total multiplier
\(O(\gamma^2+\gamma^{-2})\), not an additional \(R\).
The repeated-real-root weight is therefore at most
\[
        O\!\left(M^\eta R P \mu W
                 \sqrt{N_{\max}/N_{\min}}\right).
\]
Its ratio to (7) is power-small: the reverse ratio is
\[
 \gg M^{-\eta}\frac{H\,N_{\min}}{n^{1+\lambda} R P\mu W}
 \gg M^{-\eta}\frac{H^2}{n^{1+\lambda}R^2P(\mu W)^2}
 \ge n^{2\beta+2\varepsilon-3\lambda-a-o(1)} ,
\]
by (4), \(R\ll Q\) and \(\mu W\ll M^{2\eta}n^3/Q^2\).
This is where the second condition in (1) is used.
All three native square gaps and all three own gaps in the
remaining six-distinct tuples are now genuinely nonzero.

## 5. Distinct native derivative rows and actual original witness mates

The weighted output can also retain the full native
\(s\)-derivative separation. Here the use of the same full
\(G\) twice gives all ordered complementary terms coefficient
1, so no nonuniform complement coefficient needs to be paid.

For completeness, on any true \(s^2\) cell \(r\) used by
the native banks, \(f'(r)\) is a unit at \(s\).
For \(z\equiv r\bmod s^2\), Taylor gives
\[
       f(z)=f(r)+f'(r)(z-r)\pmod{s^4}.
\]
For two equal-score ordered triples of actual roots all
from that cell, the difference of their ordinary sums
is therefore zero modulo \(s^4\), hence is **exactly**
zero as \(s^4\gg M\). Once the common ordinary sum \(S\)
and the common scalar score \(T\) are fixed, the ordered
triple \((w_1,w_2,w_3)\) has
\[
  (w_1+w_2)(w_1+w_3)(w_2+w_3)
         =\tfrac13(S^3-T+kS).
\]
This is nonzero on the common nonzero-sign piece;
there is no remaining zero-product case for these triples.
The signed divisors determine the three pair sums and
then the ordered roots. Hence each equal-score triple
fibre in a given cell has \(O(M^\eta)\) lifts.
By orthogonality, a polynomial on any actual root
pool of size \(m\) in that one cell has sixth norm
\(O(M^\eta\sqrt m)\).

Now fix a native prime \(s\) and target pools
\(U_{s,i},U_{s,j}\), with \(i,j\in\{+,-\}\), for
the two designated endpoints. For specified actual
native \(s^2\) cells \(r,c,d\) in the three contact
slots, enlarge to all six endpoint pools before
orthogonality, then apply Hölder and these six
single-cell bounds. The count of true score-zero
tuples in these three cells, with the specified
target pools, is at most
\[
         M^\eta\sqrt{m_{r,i}m_{r,j}}\,m_c m_d ,
\]
where \(m_{r,i}=|U_{s,i}\cap[r]_{s^2}|\); the other
two cells use full native populations. Ignoring the
own constraint here is harmless, since the native
\(p\)-label of each six-distinct exact tuple attaches
afterwards from a genuine nonzero own gap.

For any derivative value modulo \(s>3\), the equation
\(f'(z)=3z^2+k\) gives at most two ordinary \(s\)-rows.
Thus the combined population within any one derivative
value over full square cells is \(O(\mu)\). If the two
complementary contacts have the same derivative value,
sum \(m_c m_d\) over this condition, at cost \(O(\mu n)\),
then use
\(\sum_r\sqrt{m_{r,i}m_{r,j}}\ll\sqrt{N_iN_j}\).
If instead the designated target contact and either
complement have the same derivative, do the corresponding
complement sum at cost \(O(\mu)\) for each \(r\),
and the last independent sum costs at most \(n\).
In all cases the total is
\(O(M^\eta\mu n\sqrt{N_iN_j})\) per \(s\).
The normalized \(q\)-weights sum to at most the
target factors \(\gamma_i\gamma_j\) for each tuple,
where \(\gamma_+=\gamma,\gamma_-=\gamma^{-1}\).
Balancing these factors against \(\sqrt{N_iN_j}\)
gives \(O(\sqrt{N_+N_-})\) in each of the four cases,
by (4). The repeated-native-derivative weight over
all \(s\) is consequently at most
\[
          O(M^\eta R\mu n\sqrt{N_+N_-})
                         \ll M^\eta n^2\sqrt{N_+N_-}.
\]
This is strictly below (7), with margin
\(n^{\varepsilon-2\lambda-o(1)}\).

At the secondary prime \(q\), each selected bridge endpoint
\(x\in U_{q,i}\) has at least \(d_i\) genuine original
witnesses in its selected role. At fixed actual
\(q^2\)-mate \(w\) of \(x\), there are only
\(O(M^\eta W)\) such witnesses: choose another native
contact, complete the remaining nonzero score, and
attach the own prime by a genuine gap. Hence each
endpoint has at least \(M^{-\eta}d_i/W\) **distinct
actual \(q^2\)-mates in original exact source witnesses**.
By \(H\ll R N_i d_i\), \(W\ll M^\eta n^2/Q\),
\(R\ll Q\), and \(N_i\le n\), this is
\[
                             \ge n^{\varepsilon-\lambda-o(1)} .
\]
One can also orient \(x,w\) in the original alternating
cycle as its two stationary roots. Each fixed exact
stationary score then allows at most \(M^\eta\mu\)
original witnesses through \(x\), by exposing
the true mate in its light \(q\)-row and prescribing the
two nonzero opposite binary scores. Thus these endpoints
have at least \(M^{-\eta}d_i/\mu\) distinct such actual
stationary levels as well.

The final output is positive weighted mass of **actual
six-distinct exact score-zero hexagons** with true
\(p,s^2\) matches, all three native \(s\)-derivative rows
regular and distinct, and a designated nonzero \(s^2\)
edge \((x,y)\) whose two actual endpoints lie in \(U_q\)
at another genuine prime \(q\) in that same nearby band.
They are in different actual \(q^2\) cells because
\(q^2s^2>M\). Their polynomially many original \(q\)
witnesses need not be witnessing one common stationary
level. The other two \(s^2\) columns need not lie in
\(U_q\); the output need not obey every additional
filter on the original exact source. In particular this
gives neither a full \(q^2\) matching nor the zero whole
ordinary defect of such a matching.
