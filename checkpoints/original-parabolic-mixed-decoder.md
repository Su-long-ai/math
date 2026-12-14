# A preassigned nonlinear first-book map and the last integer pair

**Proved signed supply. The arbitrary scalar upper is open.**
We only need to decode **one** of two books locally. The other
two unknown roots can be recovered from their *integer* score
sum, with at most a divisor loss. We obtain a nonlinear
two-source map at one old prime with no unknown map parameters
at excess above one half; below this the forced search menu
has size \(n^{1-2\delta+o(1)}\). We also give a different
all-excess result with a smaller preassigned score scale and
raw singleton lifts. The stock of a selected map in both results
is \(T/n^{2+o(1)}\), **not** \(T/n^{o(1)}\).

## 1. Conventions and source-only decoder

On a monotone comparable polynomial-height shell write
\(z_x=f(x)\) for the scores of a fixed integral cubic on \(n\)
integer roots \(A\), \(F_B(t)=\sum_{x\in B}e(tz_x)\),
\(e(t)=\exp(2\pi i t)\), \(G_B=|F_B|^4\), and
\[
   T=\int G_A^2\ge n^{5+\delta},\qquad
   H_A(d)=\int G_A(t)G_A(t+d)\,dt\ge T/L_0,\qquad L_0=n^{o(1)}.
\]
Here \(\delta>0\) is fixed and \(L=n^{o(1)}\) denotes changing
losses. Ordinary score sums of two roots and nonzero score
differences have multiplicity \(\le L\) by the cubic divisor
bound on this shell. In particular \(\widehat G_A(v)=C(v)\)
is nonnegative and even, \(C(v)\le Ln^2,\ \sum C(v)^2=T\).

The first book has four distinct roots \(x,y,x',y'\), with
\[
 v=z_x-z_y-z_{x'}+z_{y'}\ne0,\qquad q\mid v.
\]
An ordinary second book, written with the opposite orientation,
satisfies
\[
             z_u+z_w=z_a+z_b+v.
\]
All eight roots must be distinct. The four given positive
sources are \(x,y',a,b\). We count with the signed weight
\(\operatorname{Re} e(-dv)\). This is the original equation
on ordinary integers, at the supplied displacement, also for
\(d\ne0\). Nothing forces the second book to satisfy any
further residue conditions.

Fix any odd prime \(r\asymp\sqrt q,\ r^2\ge q\), any
\(k\ne0,c\) in \(\mathbb F_q\), and **any prescribed**
polynomial \(P\) of fixed positive even degree \(D\) over
\(\mathbb F_r\), e.g. \(P(i)=i^2\). For each actual root write
\[
     [k z_x+c]_q=t_x=i_x+r j_x,\quad 0\le i_x,j_x<r,\qquad
     L_h(x)=j_x-P(i_x)-h i_x\pmod r .
\]
The bracket takes the least nonnegative residue. Impose
\[
             L_h(x)=L_h(y),\qquad L_l(y')=L_l(x').              \tag{1}
\]
These two colours need not be the same; they are read from
different positive sources. We use the term chirp for \(h,l\).

Given \(x,y',h,l\), there are at most \(4D\) ordered
possibilities for the target **score residues** \(t_y,t_{x'}\).
Indeed their ordinary sum is \([t_x+t_{y'}]_q\) or that number
plus \(q\). For each sum try both low-digit carries. This fixes
the low sum \(I\) and high sum \(J\). The candidate \(i_y=i\)
must solve
\[
 P(i)+P(I-i)+h i+l(I-i)+L_h(x)+L_l(y')=J\pmod r.
\]
The leading coefficient is twice the nonzero leading
coefficient of \(P\). Recover both low digits and then the
two high digits uniquely in \([0,r)\) for each retained branch,
checking ordinary sums and bounds. The same argument decodes
in reverse. For a given \(h\) every colour has at most \(r\)
score residues. Moreover a chord with two distinct score
residues can obey (1) on its own end for **at most one**
chirp: equality of low digits would force equal high digits.

After lifting just those two target residues by the singleton
tests below, the remaining roots \(u,w\) have prescribed
integer score sum. Thus each chart has at most \(4DL\)
candidate outputs per source. Sorting the list once per source
and applying signed pigeonhole chooses one **global rank**
with at most a further subpower loss. This does not assume
that the integer binary sum has a unique ordered solution.

## 2. The old prime, with a menu prescribed before the targets

For almost every prime \(q\asymp n\), take the fixed
score-injective \(B=B_q\subset A\) from the
[one-colour selection](original-native-one-common-color.md#2-a-fixed-genuinely-injective-alphabet).
Its \(H_B(d)\ge T/L\) simultaneously at all above \(d\).
All roots in this section are in \(B\). For the given chart
and chirps let \(K_{hl}\) denote the signed count just defined.
Let \(\mu\) be any probability on \(\mathbb F_r\). We have
\[
 \boxed{\displaystyle
     \sum_{h,l}\mu(h)\mu(l)K_{hl}
        \ \ge\ \frac{T}{L q^2}-L n^3 r\sum_h\mu(h)^2 .}           \tag{2}
\]
No scaling or centre of the digit chart has to be selected by
averaging. In particular for **any** \(J\)-element list with
\[
              J\ge L' n^5r/T                                      \tag{3}
\]
and a sufficiently large subpower \(L'\), the uniform choice
gives a pair in the list with signed stock \(T/(Lq^2)\).
The two labels need not be different. In the worst case this
requires only \(J^2\le n^{\max(1-2\delta,0)+o(1)}\) candidate
label pairs, using a list of the threshold size rounded up.
For \(\delta>1/2\), **any prescribed single** chirp works
on both chords. A whole-list assertion is not a lower bound
for every member of a short list below that threshold.

To prove (2), for nonliteral chords \(e=(x,y)\) let
\(g(e)=z_x-z_y\), \(w_e=\sum_h\mu(h)1_{L_h(x)=L_h(y)}\), and
\[
 V(t)=\sum_e w_e e(tg(e)),\qquad
 U(t)=\sum_{\alpha\bmod q}
       \left|\sum_{e:g(e)\equiv\alpha} w_e e(tg(e))\right|^2 .
\]
The wave \(V\) is real. Partition by colour for each \(h\).
Cauchy gives \(V\ge |F_B|^2/r-n,\ U\ge V^2/q\). Since
\(V^2\ge G_B/(2r^2)-n^2\), integration against \(G_B(t+d)\)
gives at least \(T/(L q r^2)\); the loss \(Ln^4/q\) is
power-smaller. This is the desired mixed sum before
properness deletions.

At zero lag, group the chords by **nonzero integer** gap.
Each group has at most \(L\) members. By the at-most-one
chirp observation and the \(r\) bound on each colour,
\[
  C(0)\sum_g\left(\sum_{e:g(e)=g}w_e\right)^2
              \le L n^2\sum_e w_e^2\le L n^3 r\sum_h\mu(h)^2 .
\]
At nonzero lag, \(x=x'\) or \(y=y'\) is impossible by
score injectivity. A crossed repetition \(x=y'\) or \(y=x'\)
costs \(O_D(n)\) first books for each \(h,l\), by the
two-source decoder in the appropriate direction. Multiply by
\(Ln^2\) for their partners. There are at most \(O_D(n^2)\)
first books per \(h,l\). At each fixed nonzero lag, the number
of ordinary second books with a specified root, or any internal
repetition, is \(\le Ln\): fix one other root and use binary
multiplicity; for an opposite-sign repetition use the
nonzero difference, and for a same-sign one use the binary
sum after fixing the repeated entry. Thus all further prices
are \(\le Ln^3\), negligible against \(T/(L q^2)\).
This proves (2).

In particular at \(d=0\) a sufficient upper test for every
excess \(T\ge n^{5+\delta}\) would be to find **one**
admissible old prime and chart and a list satisfying (3)
for which all the corresponding true \(K_{hl}\) are
\(n^{3+o(1)}\). That upper bound is not supplied here.

## 3. An all-excess fixed chirp with a smaller prime and extra raw tests

We give a second, separate result. Write \(\lambda=\sqrt T/n^2\).
Choose \(q\asymp n^\beta\) with
\[
       0<\beta<\min(1,4\delta,2(1+\delta)/3).
\]
Take two disjoint raw prime pools of respective scales \(R,S\),
with at least \(R/L,S/L\) members; keep these disjoint from
the score prime pool (pools of the same scale may be split).
We require, with power margins,
\[
        RSq\gg n,\qquad Rr\ll\lambda,\qquad S^2 q r\ll\lambda^2.
                                                                    \tag{4}
\]
Indeed positive exponents for \(R,S\) may be taken below
\((1+\delta-\beta)/2,(1+\delta-3\beta/2)/2\), respectively;
the sum of those endpoints and \(\beta\) is
\(1+\delta-\beta/4>1\). Thus one may arrange
\(RSq=n^{1+\xi+o(1)}\) for any sufficiently small fixed \(\xi>0\).

At almost every such \(q\), prescribe the chart as in §1
and **any single** \(h=l\). On the first book require
four raw prime marks
\[
 p\mid x-y,\quad p'\mid x'-y',\qquad
 s\mid x-x',\quad t\mid y-y',
 \qquad p,p'\asymp R,\quad s,t\asymp S.
\]
Repetitions within one pool are permitted. Require \(x,y\)
each alone in \(A\) in both joint classes
\[
    (z\bmod q,\ \text{root}\bmod ps),\qquad
    (z\bmod q,\ \text{root}\bmod pt)
\]
and analogously for \(x',y'\) with \(p'\). Then **one global
choice of the four primes** gives proper signed stock
\[
                       T/(L (RSq)^2)                              \tag{5}
\]
as a lower bound. Before selecting those names, the lower
bound in the normalized average is \(T/(L q^2)\). The first
two output scores from §1 now give genuine lifts because the
candidate for \(y\) has residues \(x\bmod p,\ y'\bmod t\)
and that for \(x'\) has \(y'\bmod p',\ x\bmod s\). The
second pair is again the residual binary sum. By slowly
decreasing \(\xi\) this gives a chart with
\(T/n^{2+o(1)}\) signed stock. It does not put the smaller
score prime at the old scale.

### Chart and positive test

First discard roots with score class size \(>Ln/q\) and
call the retained alphabet \(B\). It can be chosen with
\(H_B(d)\ge T/L\), by the same one-slot deletion argument
as in §2. We also arrange
\[
        \sum_{0\ne v:q\mid v} C(v)^2\le LT/q .
\]
Both hold for almost all \(q\) by averaging actual divisors.
For each \(p,s,t\) let \(B_{pst}\subset B\) retain only the
roots satisfying both full-\(A\) singleton requirements.
A fixed root fails a given test with joint probability
\(\le Ln/(qRS)\) over \(q,p,s,t\): choose another root, then
use divisors of the nonzero score difference for \(q\) and
of the raw difference for the two distinct raw primes.
Consequently
\[
   \mathbb E_{p,s,t}\int|F_B-F_{B_{pst}}|^8\le n^{-\eta}T
\]
for some fixed \(\eta>0\) at almost every \(q\), by counting a
single deleted slot before averaging and using Markov.
These choices do not depend on \(h\) or on \(d\).

Use the [independent edge test](original-eight-distinct-crt-cuts.md)
but include the prescribed horizontal colour and the score lag.
For fixed \(s,t\), set
\[
 A_{xy}(\theta)=
 1_{x\ne y,\ L_h(x)=L_h(y)}\, e(\theta(z_x-z_y))
    \mathbb E_p p\,1_{x,y\in B_{pst}}1_{p\mid x-y},
 \qquad V_{st}=\sum_{x,y} A_{xy}.
\]
The real wave obeys
\[
 V_{st}\ge r^{-1}\mathbb E_p |F_{B_{pst}}|^2-2Rn
\]
by Cauchy on the \(p r\) joint rows. Define
\[
 U=\mathbb E_{s,t}st\sum_{\alpha\bmod q,\ i\bmod s,\ j\bmod t}
 \left|\sum_{\substack{z_x-z_y\equiv\alpha(q)\\
                         x\equiv i(s),\ y\equiv j(t)}}A_{xy}\right|^2
       \ \ge\ q^{-1}\mathbb E_{s,t} V_{st}^2 .
\]
Exactly as in §2 of the independent edge test, Hölder bounds
the norm of \(\mathbb E_{p,s,t}|F_{B_{pst}}|^2-|F_B|^2\)
in \(L^2(G_B(\theta+d)d\theta)\) by \(2n^{-\eta/8}\sqrt T\).
The constant term \(2Rn\) in this norm costs \(LRn^2\),
power-smaller than \(\sqrt T/r\) by (4). Hence Jensen and
the positive part give
\[
                       \int U G_B(\theta+d)\,d\theta
                                   \ge T/(L q r^2).
\]
The expansion uses independent primes \(p,p'\) inside the
square and weights \(pp'st\) averaged over the four names.

### Properness prices

In a nonliteral raw edge the averaged weight is \(\le L\)
by divisors. A literal vertical edge costs at most \(2S\).
All colour classes in \(B\) contain at most \(Ln/r\) roots.

* At zero lag the price is \(\le LS^2 n^4/r\): choose
  one of at most \(Ln^2/r\) horizontal chords, its mate
  by true nonzero difference multiplicity, then use \(C(0)\).
* At \(v\ne0,\ x=x'\), the tail difference is nonzero,
  with \(\le L\) possible ordered tails. There are
  \(\le Ln/r\) choices for the common head by its colour.
  Thus the coefficient is at most \(LSn/r\); the support
  size is \(\le Ln^2/q\) by the score class cap on the two
  tails. Cauchy against \(C(v)\) on nonzero multiples of
  \(q\) costs \(\le LS n^2\sqrt T/(q r)\). The same proof
  works for \(y=y'\). Both this and the preceding price are
  power-small by (4), since (4) also implies \(Sr\ll\lambda\).
* In the remaining cases no edge is literal. The crossed
  internal repetitions have at most \(Ln^3/q^2\) first
  books by §1 on the repeated source and the score cap on
  both outputs. With \(C(v)\le Ln^2\) this costs \(Ln^5/q^2\).
  Similarly the total first-book mass here is at most
  \(Ln^4/q^2\), by choosing two sources. Any contacts
  with the second book or repetitions inside it cost
  \(\le Ln\) partners per first book at nonzero lag,
  again negligible as \(T\ge n^{5+\delta}\).

This proves the normalized lower. Signed pigeonhole over
the four names gives (5).

## Calibration and next test

The [exact checks](../experiments/original_parabolic_mixed_decoder.py)
enumerate all residue-pair answers against the decoder, verify
positive squares in the third cyclotomic field, check the two
CRT singletons, and recover the final pair on true cubic octets.
The small examples are fifth-scale controls, not asymptotic
evidence of an excess. In particular the map is allowed to
have many genuine solutions.

The next test is to control the actual intersection of the
last binary sumset with the shifts **predicted by one**
prescribed digit chart. The chart is allowed to see the
whole input but not the unknown first-book targets. No
independence between the integer lifts and the parabolic
colours is justified. Neither result counts the whole
unmarked ledger at the fifth scale.
