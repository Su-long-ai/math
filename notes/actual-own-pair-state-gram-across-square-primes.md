# Two actual own-pair states survive a nearby square-prime change

This is a stronger exact-state overlap than the
[one-real-bridge vertex kernel](weighted-hexagon-overlap-of-nearby-square-banks.md).
The two overlapping labels here each retain **two real roots
and their original own prime \(p\)**. A true \(p,s^2\)
score-zero hexagon has two disjoint directed own \(p\) pairs,
both of which also occur, with the same actual \(p\) and
at the same secondary nearby prime \(q\ne s\), in original
exact \(p,q^2\) witnesses. Those original witnesses at
\(q\) need not be one and the same hexagon.

Work at \(M\asymp n^2,\ P=n^a,\ Q=n^b,\ b=1/2+\beta\),
with a genuine common-depth-two source of labelled exact
six-root count \(\mathcal H_0\ge n^{3+\varepsilon-o(1)}\),
\(\varepsilon=\delta-a-2\beta>0\).
Use the normalized \(f(T)=T^3+kT\) on an actual injective
common nonzero-sign piece. All source roots and scores have
polynomial height, all native \(s^2\) contacts and own \(p\)
matches have nonzero ordinary gaps, the three native
derivative rows are regular and distinct, and the usable
ordinary \(s\) rows are light to \(\mu\ll M^\eta n/Q\).
The entire usable ordered nonzero \(s^2\)-contact bank at
each \(s\) has size at most \(W\ll M^\eta n^2/Q\).
Use fixed small \(\lambda>0\) with
\(2\lambda<\varepsilon\) and
\(3\lambda<2\beta+2\varepsilon\), with margins.
An additional full factor \(P\) is not needed for the
repeated-root deletion below.

## 1. Original exact witness degrees for real ordered p states

Orient the native \(s^2\) contact slots of an original
record as \(x^+-y^-,\,c^+-u^-,\,v^+-d^-\) so the own matching
is \(x\leftrightarrow u,\ y\leftrightarrow v,\
c\leftrightarrow d\) at \(p\). This is just following the
original alternating six-cycle with a choice of its first
oriented contact; it does not replace any genuine match.
The state labels are
\[
     X=(p;x,u),\quad Y=(p;y,v),\qquad
     Z_X=f(x)-f(u),\quad Z_Y=f(y)-f(v),
\]
with the exact score equation
\[
                    Z_X-Z_Y+f(c)-f(d)=0.                   \tag{1}
\]
Both ordered states have a genuine nonzero own gap
divisible by the actual \(p\). Their universe over the
same input has size \(O_a(n^2)\): at each ordered pair
of distinct roots the nonzero gap has only boundedly many
prime divisors in the fixed-power own band. In particular
the universe does not have an extra full \(P\) factor.

For a specified state \(X\) and native \(s\), at most
\(M^\eta\mu^2\) original records pass through it in this
role. Choose the two actual \(s^2\)-mates of its two
specified roots, at cost \(\mu^2\), then the last native
contact has a prescribed nonzero binary score and is
divisor-thin. The same holds for the other role.
The own prime is already part of the true state.

As in the previous overlap proof, dyadicize **original
witness degrees** separately at the two labelled states,
then their actual pool sizes across native primes, keeping
logarithmic fractions of the true source count. Write
\(U_{s,+},U_{s,-}\) for the two selected state pools,
\(d_\pm\) for the degree bin lower endpoints, and \(N_\pm\)
for their comparable pool sizes. Keep a short prime
interval of width \(O(Q/n^\lambda)\) with a maximal
share of the remaining actual source weight. Write
\(\mathcal S\) for the set of its \(R\ll Q\) native
primes and \(H\) for its retained source count. Thus
\[
 \mathcal H_0\le n^{\lambda+o(1)}H,\quad
 H\ge n^{3+\varepsilon-\lambda-o(1)},\quad
 R N_\pm d_\pm\le\mathcal H_0,\quad
 H\ll R N_\pm d_\pm .                                     \tag{2}
\]
It follows from the fixed-state bound that
\[
           N_\pm\gg M^{-\eta} H/(R\mu^2)
                   \ge n^{1+b+\varepsilon-\lambda-o(1)} .
\]

For the same actual state universe define
\[
   t(X)=|\{q\in\mathcal S:X\in U_q\}|,\qquad
   U_s=U_{s,+}\cup U_{s,-}.
\]
Take \(L_\pm\) to be a sufficiently small constant times
\(H/(n^2 d_\pm)\), rounded down. Omitting from the source
records whose state in role \(\pm\) has \(t<L_\pm\)
costs at most \(O_a(n^2 L_\pm d_\pm)\) by the old degree
cap on the bin, so the surviving source mass is still
\(\gg H\). The global bound \(d_\pm\ll M^\eta\mu^2\)
gives \(L_\pm\ge n^{\varepsilon-\lambda+2\beta-o(1)}\),
in particular \(L_\pm\ge2\).

## 2. Exact state Gram kernel and the larger zero-target block

For fixed \(s,p\), use just the states with that \(p\).
Let
\[
 F_{s,p,h}^{u}(\theta)=
    \sum_{\substack{c\in A\ {\rm usable\ at}\ s\\
         c\equiv u\ (s^2),\ c\ne u,\ c\equiv h\ (p)}}
            e(\theta f(c)).
\]
On the full selected actual state set, define the kernel
as a direct sum across \(p\)'s and also across the primary
\(s^2\) cells. Its entry for fixed \(p\) is
\[
 \begin{split}
  K_{s,p}(X,Y)={}&{\bf1}_{x\equiv y\ (s^2)}
    \sum_{h\bmod p}\int_{\mathbb T}
       e(\theta(Z_X-Z_Y))\,
       F_{s,p,h}^{u}(\theta)
       \overline{F_{s,p,h}^{v}(\theta)}\,d\theta .
 \end{split}                                               \tag{3}
\]
This is positive semidefinite by the actual Gram vectors
\(e(\theta Z_X)F_{s,p,h}^{u}(\theta)\). Every entry is a
nonnegative real exact count by orthogonality. The
coefficient-one summands count the actual completions
\(c\ne u,\ d\ne v\), with \(c\equiv d\bmod p\), in (1).
The source is therefore contained literally, with no
change of orientation or relabelling of its native matches.
For arbitrary off-diagonal entries, the signs remain
\(x,v,c\) positive and \(y,u,d\) negative.

One must remove all terms with **actual \(x=y\)**, not
merely the state diagonal \(X=Y\). The submatrix with
\(x=y\) is a direct sum of nonnegative symmetric blocks
indexed by \(p,x\). At fixed \(X=(p;x,u)\), for each of
the at most \(\mu\) \(c\)'s, its row entry requires
\[
                         f(c)-f(u)=f(d)-f(v)\ne0 .
\]
This pins \(v,d\) in only \(M^\eta\) ways by the exact
nonzero binary score bound, even if \(v=u\).
Consequently every block row sum, and hence its operator
norm, is \(O(M^\eta\mu)\). This removes all zero target
chords at the genuine state-diagonal scale.

## 3. Weighted source saturation from actual degrees

Take \(\gamma^2=\sqrt{N_-/N_+}\). For \(q\ne s\)
use the following nonnegative vector on the actual states
of \(U_s\) (zero if \(t(X)=0\)):
\[
 a_{q,s}(X)=
  \frac{{\bf1}_{X\in U_q}}{\sqrt{t(X)}}
  \left(\gamma\,{\bf1}_{X\in U_{s,+},t(X)\ge L_+}
       +\gamma^{-1}{\bf1}_{X\in U_{s,-},t(X)\ge L_-}\right).
\]
The coefficient of a true source cross-role entry is
\(\gamma\gamma^{-1}=1\). Gram Cauchy over \(q\ne s\),
then sum over \(s,p\). Each original surviving source
state occurs \(t(X)-1\) times in that sum of vectors,
so it receives coefficient at least a fixed constant
times \(\sqrt{t(X)}\).
By (2) the resulting lower for the total positive form
is
\[
 \gg H\sqrt{L_+L_-}/R
 \gg \frac{H^2\sqrt{N_+N_-}}{n^2\mathcal H_0}
 \ge n^{-\lambda-o(1)}\frac{H\sqrt{N_+N_-}}{n^2}.           \tag{4}
\]
Normalizing by \(1/\sqrt t\) also gives
\(\sum_{q\ne s}\|a_{q,s}\|^2\ll
 \gamma^2 N_++\gamma^{-2}N_-\ll\sqrt{N_+N_-}\);
this remains true when the two target pools intersect.
The whole \(x=y\) block loss is therefore
\(O(M^\eta R\mu\sqrt{N_+N_-})\).
Since \(R\mu\ll M^\eta n\), this is power-smaller
than (4), with margin \(n^{\varepsilon-2\lambda-o(1)}\).

The remaining three native contacts are all nonzero.
If there is any repeated actual root, two of those
three genuine contacts share an endpoint. Expose one
whole nonzero \(s^2\) contact in \(W\) ways, its shared
endpoint's mate in the other contact in \(\mu\) ways,
and complete the last nonzero score by divisors.
For every completed real tuple, the own \(p\) is attached
to one of the two **known nonzero state gaps**, so this
estimate does not buy a full own band even for replicas.
The sum of normalized \(q\) weights on that tuple
is \(O(\gamma^2+\gamma^{-2})\), by Cauchy on the
two state membership vectors. Thus the repeated-root
weight is bounded by
\[
                   O(M^\eta R W\mu\sqrt{N_{\max}/N_{\min}}).
\]
The reverse ratio of (4) to this upper is at least
\[
 M^{-\eta}\frac{H N_{\min}}{n^{2+\lambda}R W\mu}
 \ \gg\ M^{-\eta}\frac{H^2}{n^{2+\lambda}R^2 W\mu^3}
 \ \ge\ n^{2\beta+2\varepsilon-3\lambda-o(1)}
\]
using \(R\ll Q,\ W\mu^3\ll M^\eta n^5/Q^4\).
It is a fixed power, as required.

## 4. What is actually forced

There is positive weighted mass of six-distinct exact
\(p,s^2\) hexagons on the original \(A\), with two
genuine disjoint own-pair states \(X=(p;x,u)\),
\(Y=(p;y,v)\) that both belong to \(U_q\) at the
**same** distinct nearby genuine prime \(q\).
In particular the two entire ordered pairs of actual
roots and their own prime occur in original exact
\(p,q^2\) witnesses, not merely their endpoints or
their phase classes separately. The output has
\(s^2\mid x-y\ne0\), hence \(x,y\) are in different
actual \(q^2\) cells since \(q^2s^2>M\).
Both own states also have high actual secondary-label
multiplicity \(t\), as imposed before the positive
average.

In the output the native \(s\)-derivative of the first
contact is different from each of the two others:
state \(X\) belongs to an original \(s\) witness where
\(x,u\) come from different regular derivative rows,
and similarly for \(Y\) and \(y,v\), while \(x,y\)
now share their true \(s^2\) row. Separating the two
complementary derivatives from each other is not
proved by this state argument. It neither changes the
matching to a different permutation nor claims all
original public cuts for the new \(s\)-tuple.

Original \(q\) witnesses for a specified state have
genuine q-square mates on both of its own endpoints:
each fixed actual mate of either root costs at most
\(M^\eta\mu\) witnesses, by exposing the second mate
and then the last nonzero binary score. Thus a state
in \(U_{q,i}\) has at least \(M^{-\eta}d_i/\mu\)
distinct genuine original \(q^2\)-mates at each end
(usually this is much more informative than plain
membership in a heavy root residue). This is one
state's own witness diversity, not overlap of the
two states' actual mate sets or of their full score
banks. In particular a second complete square
matching on the output six roots remains unproved.

## 5. Actual completed-pair tags, including the same third own p-row

The state argument preserves a small finite tag of a **real**
completion without choosing a residue substitute for the
completed root. Let \(\chi_s(p;x,u;c)\) be any prescribed
deterministic label of the actual state and its actual
nonzero native \(s^2\)-mate \(c\) of \(u\), taking values
in a menu of size \(J\le n^\jmath\) (uniformly per state
and prime, in a common alphabet so equality is defined).
Encode \(X=(p;x,u;\chi_s(p;x,u;c))\) in the source, and
analogously use \(\chi_s(p;y,v;d)\) on \(Y\). These two
labels need not be the same as one another. Each is
preserved separately when the native prime changes.

The ambient universe now costs \(O_a(n^2 J)\).
Its native per-state exact degree is still
\(O(M^\eta\mu^2)\). In (3), replace each
\(F_{s,p,h}^{u}\) by the sum on the actual roots \(c\)
with that state's advertised tag; the Gram proof and
the coefficient-one expansion are otherwise unchanged.
At \(x=y\), fixing \(X,c\) and the nonzero exact score
still determines divisor-many \(v,d\), and the
**completed \(d\) determines the tag of \(Y\)**.
Thus the entire zero-target block still has row cap
\(M^\eta\mu\), not \(J M^\eta\mu\).
Likewise the same-root replica census on completed
sextuples pays no extra \(J\), since the two native
tags are already determined by their completed real
mates.

Dyadicize actual original *tagged* witness degrees as
before, and take \(L_\pm\asymp H/(n^2Jd_\pm)\) for the
low-membership deletion. The positive lower in (4)
is replaced by
\[
 \gg \frac{H^2\sqrt{N_+N_-}}{n^2J\mathcal H_0}.
\]
The block and same-root replica upper bounds are
unchanged in form. Consequently the comparison margins
are respectively
\(n^{\varepsilon-2\lambda-\jmath-o(1)}\) and
\(n^{2\beta+2\varepsilon-3\lambda-\jmath-o(1)}\).
Take \(\jmath\) smaller than both exponents with fixed
margin. This also leaves \(L_\pm\) a positive power.
The resulting two real own pairs, with the same
actual \(p\), each have original exact \(q\) witnesses
that preserve their tags on genuine completed \(q^2\)
mates. This argument needs a deterministic tag on the
completed native tuple, not multiple freely adjoined
copies of the same completion.

In particular take \(\chi_s=c\bmod p\), with
\(J\ll P\) and the additional small-\(a\) margin.
In the output at \(s\) the two actual completed
roots \(c_s,d_s\) are in one common \(p\)-row \(h\)
by the kernel. The two original \(q\) witness banks
now each have genuine \(q^2\)-mates \(c_q,d_q\)
of \(u,v\), respectively, in that **same exact row**
\(h\). Thus these two real \(q\)-mates can be chosen
to make an actual third own \(p\)-pair if distinct;
their equality, when possible, is not excluded by
the tag. Neither mate is being identified with its
\(s^2\)-counterpart; such nonzero gaps could not
carry both square primes at the given height.

For any additional fixed integer modulus \(B\), one
can also include the residue of the integer
\((f(c)-f(u))/s^2\bmod B\) in the tag, paying at most
\(O(PB)\) distinct values. Under the same stated
budget, the two real \(q\)-mate banks then preserve
the congruence
\[
 \frac{f(c_q)-f(u)}{q^2}
   -\frac{f(d_q)-f(v)}{q^2}
        \equiv \frac{f(y)-f(x)}{s^2}\pmod B,
\]
by the exact equality at the original output \(s\).
All three quotients refer to actual square-matched
gaps. This is a congruence on the real normalized
mate scores, not an equality, and a modulus of
physical-score size is not within the tag budget.
