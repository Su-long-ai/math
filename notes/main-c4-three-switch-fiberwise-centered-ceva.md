# C4 three-switch fiberwise centered Ceva placement

**Status: PROVED exact three-switch phase separation and companion-side Bessel bound. Main scalar eighth remains OPEN at the centered star analysis / scalar-principal cross term.**

The current short-branch placement problem asks whether the centered two-star
scalar operator and the centered PGL2 Ceva operator act on compatible axes
before the already-paid bounded completion to the full twelve-root state.

A literal tensor-product assumption is unnecessary.

Once all three genuine switched levels are Fourier retained, their phase
factorizes exactly across the physical Ceva bipartition, for every fixed pair
of companion score offsets \((r,s)\). Therefore the centered Ceva expander
may be applied **pointwise in the three switch frequencies**.

The companion half has a uniform \(O_P(1)\) analysis norm on the regular
role-separated chart, because its three exact scores are fixed and every
fixed exact score / Cayley-label edge state has \(O_P(1)\) physical lifts.

Thus the only nontrivial analytic norm left by this placement is the star
half. That star half is precisely the side carrying the common base \(h\),
hence it is the correct place for the already-established centered triangle
Markov operator \(P^\circ\).

No product independence of scalar and label coordinates is assumed.

---

## 1. Exact physical state

Work on the derivative-regular role-separated tangent-Ceva lane.

Use the exact score coordinates

\[
d_{01}=h,\qquad
d_{02}=h+r,\qquad
d_{03}=h+s,
\]
\[
d_{12}=r,\qquad
d_{13}=s,\qquad
d_{23}=s-r.
\tag{1}
\]

Write the six actual Cayley labels as

\[
(A,B,C)=(Z_{01},Z_{02},Z_{03}),
\qquad
(X,Y,Z)=(Z_{12},Z_{13},Z_{23}).
\tag{2}
\]

The physical Ceva relation is

\[
(A,B,C)\sim_{\rm Ceva}(X,Y,Z).
\tag{3}
\]

The three actual switched levels are

\[
t_0=h+r+P(x_{01})-P(x_{23}),
\tag{4}
\]
\[
t_1=h+P(x_{02})-P(x_{13}),
\tag{5}
\]
\[
t_2=h+P(x_{03})-P(x_{12}).
\tag{6}
\]

All roots and labels here are literal physical coordinates of the same
twelve-root hollow object.

---

## 2. Three switch frequencies separate the two Ceva shores

Take three torus frequencies

\[
\gamma,\alpha,\beta.
\]

From (4)--(6),

\[
\begin{aligned}
-\gamma t_0-\alpha t_1-\beta t_2
={}&
-\gamma r
-(\gamma+\alpha+\beta)h \\
&-\gamma P(x_{01})
-\alpha P(x_{02})
-\beta P(x_{03})\\
&+\gamma P(x_{23})
+\alpha P(x_{13})
+\beta P(x_{12}).
\end{aligned}
\tag{7}
\]

Therefore

\[
\boxed{
e(-\gamma t_0-\alpha t_1-\beta t_2)
=
e(-\gamma r)
\,U_{\gamma,\alpha,\beta}(\sigma)\,
V_{\gamma,\alpha,\beta}(\tau),
}
\tag{8}
\]

where the star state is

\[
\sigma=(e_{01},e_{02},e_{03};h,r,s)
\]

and

\[
U_{\gamma,\alpha,\beta}(\sigma)
=
e\!\left(
-(\gamma+\alpha+\beta)h
-\gamma P(x_{01})
-\alpha P(x_{02})
-\beta P(x_{03})
\right),
\tag{9}
\]

while the companion state is

\[
\tau=(e_{12},e_{13},e_{23};r,s)
\]

and

\[
V_{\gamma,\alpha,\beta}(\tau)
=
e\!\left(
\gamma P(x_{23})
+\alpha P(x_{13})
+\beta P(x_{12})
\right).
\tag{10}
\]

Every multiplier in (9)--(10) has modulus one.

The factor \(e(-\gamma r)\) depends only on the fixed companion score offset
and is harmless.

Equation (8) is the exact replacement for an abstract tensor-product
assumption.

---

## 3. Frequency-dependent Ceva shore vectors

Fix \(r,s\) and a switch-frequency triple
\(\lambda=(\gamma,\alpha,\beta)\).

Let \(a_\sigma\) and \(b_\tau\) be arbitrary physical coefficient vectors
already carrying any exact scalar weights, role masks, and Hilbert
decorations which do not alter the six Cayley labels.

Define the star label vector

\[
F_{r,s,\lambda}(A,B,C)
=
\sum_{\substack{\sigma:\\
(Z_{01},Z_{02},Z_{03})=(A,B,C)}}
a_\sigma U_\lambda(\sigma),
\tag{11}
\]

and the companion label vector

\[
G_{r,s,\lambda}(X,Y,Z)
=
\sum_{\substack{\tau:\\
(Z_{12},Z_{13},Z_{23})=(X,Y,Z)}}
b_\tau V_\lambda(\tau).
\tag{12}
\]

Let \(\mathsf A_{\rm Ceva}\) be the normalized Ceva operator of degree
\(p^2\),

\[
\mathsf A_{\rm Ceva}
=
\Pi_{\rm lab}
+
\mathsf A_{\rm Ceva}^\circ,
\qquad
\|\mathsf A_{\rm Ceva}^\circ\|_{2\to2}\le p^{-1}.
\tag{13}
\]

Then the exact centered-label contribution at this fixed
\((r,s,\lambda)\) is

\[
\boxed{
\left\langle
F_{r,s,\lambda},
\mathsf A_{\rm Ceva}^\circ
G_{r,s,\lambda}
\right\rangle.
}
\tag{14}
\]

Consequently

\[
\boxed{
\left|
\left\langle
F_{r,s,\lambda},
\mathsf A_{\rm Ceva}^\circ
G_{r,s,\lambda}
\right\rangle
\right|
\le
p^{-1}
\|F_{r,s,\lambda}\|_2
\|G_{r,s,\lambda}\|_2.
}
\tag{15}
\]

The \(p^{-1}\) gain is therefore available **before summing the switch
frequencies**.

Equation (15) is a valid ambient Ceva estimate **only after** the physical
coefficient has been factorized into the two shore vectors (F,G).
A later arbitrary edgewise completion mask need not preserve it.

---

## 4. Companion-side label fibres are bounded

Fix \(r,s\).

The three companion edges have exact nonzero scores

\[
r,\qquad s,\qquad s-r.
\tag{16}
\]

On the retained derivative-regular Cayley chart, main already proves that a
fixed exact score and fixed Cayley label

\[
(d,Z)
\]

have only \(O_P(1)\) physical ordered root-pair lifts.

Therefore a fixed companion label triple

\[
(X,Y,Z)
\]

has at most

\[
\boxed{O_P(1)}
\tag{17}
\]

physical companion states

\[
(e_{12},e_{13},e_{23})
\]

with scores (16).

This conclusion survives all role-separated, root-distinct, hollow, and
private restrictions because those only delete states.

---

## 5. Uniform companion Bessel estimate

For arbitrary coefficients \(b_\tau\), (17) and Cauchy on each label fibre
give

\[
\begin{aligned}
\|G_{r,s,\lambda}\|_2^2
&=
\sum_{X,Y,Z}
\left|
\sum_{\tau\mapsto(X,Y,Z)}
b_\tau V_\lambda(\tau)
\right|^2\\
&\le
O_P(1)
\sum_\tau |b_\tau|^2.
\end{aligned}
\tag{18}
\]

Hence

\[
\boxed{
\sup_{r,s,\lambda}
\|G_{r,s,\lambda}\|_2
\ll_P
\left(\sum_\tau|b_\tau|^2\right)^{1/2}.
}
\tag{19}
\]

There is no \(n\), \(p\), score-row, or label-support loss on the companion
shore.

This is stronger than merely saying that the companion shore has
subpower total support: it is a genuine Hilbert Bessel bound.

---

## 6. The star shore is the only remaining large analysis map

The star edges have scores

\[
h,\qquad h+r,\qquad h+s,
\tag{20}
\]

so their common base \(h\) remains free.

For a fixed label triple \((A,B,C)\), fixed \(h\) again gives only
\(O_P(1)\) physical star lifts. Thus all polynomial growth of

\[
\|F_{r,s,\lambda}\|_2
\]

comes from coherent aggregation in \(h\), not from a thick fixed
score/label fibre.

This is exactly the scalar direction isolated by the centered two-star
kernel

\[
C^\circ(t,u)
=
C(t,u)-\frac{S_tS_u}{S_0}
\tag{21}
\]

and its triangle Markov representation \(P^\circ\).

So the unresolved norm is no longer an unspecified tensor-axis issue. It is

\[
\boxed{
\text{the centered star-side physical analysis map in the common base }h.
}
\tag{22}
\]

---

## 7. Bounded completion does not by itself preserve the Ceva spectral gain

Main already proves that the seed consisting of

* the six triangle roots;
* the exact coordinates \(r,s,t_0\);

has \(O_P(1)\) full twelve-root completions, and the incidence map \(J\)
has

\[
\|J\|_{2\to2}=O_P(1).
\tag{23}
\]

This pays **replication**.  It does not pay **spectral restriction**.

Indeed take any regular bipartite graph with normalized centered adjacency
norm \(p^{-1}\), and choose one perfect matching inside it.  Regard that
matching as a completion relation.  Every seed then has exactly one
completion, so both forward and reverse completion fibres are one.  But the
matching operator has norm one on its own physical support.  The ambient
\(p^{-1}\) cancellation has disappeared.

Therefore the implication

\[
\text{bounded completion fibre}
\Longrightarrow
\text{centered Ceva }p^{-1}\text{ survives}
\]

is false in general.

What (8) does prove is narrower and still useful: the switch phases
themselves do not re-couple the two shores.  In particular

\[
P(x_{23})
=
h+r+P(x_{01})-t_0
\]

is not the phase obstruction after the \(t_0\)-frequency is retained.

The remaining completion theorem must instead show one of:

1. the physical coefficient factorizes into Hilbert-valued shore vectors
   **before** the Ceva contraction;
2. the completion mask has a nontrivial Schur-multiplier bound on the
   centered Ceva operator;
3. aggregation over the exact scalar coordinates restores enough of the
   \(p^2\)-regular Ceva neighbourhood before the sparse mask is applied.

---

## 8. Exact remaining analytic target

Combining (15) and (19), the centered-label contribution is bounded by

\[
\boxed{
p^{-1}
\|F_{r,s,\lambda}\|_2
\left(\sum_\tau|b_\tau|^2\right)^{1/2}.
}
\tag{24}
\]

Thus the short tangent-Ceva branch is reduced to proving a lossless
physical star-side inequality of the form

\[
\boxed{
\sum_{r,s}
\int_{\lambda}
\|F^\circ_{r,s,\lambda}\|_2^2
\,d\lambda
\ll
M^{o(1)}
\operatorname{tr}
\left(
C^\circ|_{\mathcal T_U}
\right)
\times
(\text{already-paid scalar factors}),
}
\tag{25}
\]

where \(F^\circ\) means the canonical scalar-principal component in the
common base \(h\) has been removed **before** the label contraction.

Main already has

\[
\operatorname{tr}
(C^\circ|_{\mathcal T_U})
\le
M^{o(1)}n^4.
\tag{26}
\]

At \(p\asymp n\), (24)--(26) would place the double-centered part at the
missing \(n^{-1}\) scale.

---

## 9. Scalar-principal × label-centered term remains separate

The four-term centering ledger contains

\[
C_{\rm prin}\times\mathsf A_{\rm Ceva}^\circ
\tag{27}
\]

in addition to the fully centered term.

The exact phase separation (8) applies equally to (27), but the star
coefficient then lies in the rank-one scalar direction rather than in
\(F^\circ\).

Therefore this note does **not** declare the short branch closed.

The remaining obligations are now exactly:

1. prove the star-side centered Bessel estimate (25);
2. bound or route the rank-one cross term (27).

Both are one-shore scalar normalization questions. The companion shore,
Ceva spectrum, three-switch phase placement, and twelve-root completion are
already paid.

---

## 10. Verdict

**PROVED**

\[
\boxed{
\text{three genuine switch frequencies}
\Longrightarrow
\text{fiberwise star/companion phase separation}
}
\]

and, at every fixed frequency,

\[
\boxed{
\text{centered Ceva contraction}
\le
p^{-1}
\times
\text{star analysis norm}
\times
\text{companion analysis norm}.
}
\]

The companion analysis norm is \(O_P(1)\)-Bessel after the original
physical coefficient \(\ell^2\) norm.

Thus the previous vague question

\[
\text{“do the centered scalar and Ceva axes tensorize?”}
\]

is superseded by the precise star-side centered Bessel target (25).

**OPEN**

the centered star analysis and scalar-principal × label-centered cross term.

**Main scalar eighth remains OPEN.**


---

## 11. Exact \(\mu^3\)-energy of the star analysis map

The switch-frequency measure is not Haar.  The hard-level Fourier identity is

\[
d\mu(\theta)
=
\frac{|S(\theta)|^4}{R_0}\,d\theta,
\qquad
\mathbb E_\mu e(-\theta t)
=
\frac{R_t}{R_0}.
\tag{27}
\]

Therefore one must evaluate the star analysis norm in \(L^2(\mu^3)\), not
in flat Fourier measure.

For one star state \(\sigma\), define the three star phase coordinates

\[
q_0(\sigma)=h+P(x_{01}),
\]
\[
q_1(\sigma)=h+P(x_{02}),
\]
\[
q_2(\sigma)=h+P(x_{03}).
\tag{28}
\]

Then (9) is simply

\[
U_{\gamma,\alpha,\beta}(\sigma)
=
e(-\gamma q_0(\sigma))
e(-\alpha q_1(\sigma))
e(-\beta q_2(\sigma)).
\tag{29}
\]

Using the oriented edge score equations,

\[
P(y_{01})-P(x_{01})=h,
\]
\[
P(y_{02})-P(x_{02})=h+r,
\]
\[
P(y_{03})-P(x_{03})=h+s,
\]

we have

\[
\boxed{
q_0(\sigma)=P(y_{01}),
\quad
q_1(\sigma)=P(y_{02})-r,
\quad
q_2(\sigma)=P(y_{03})-s.
}
\tag{30}
\]

Thus, for two star states \(\sigma,\sigma'\) with the same Cayley-label
triple, the fixed \(r,s\) disappear from the phase differences:

\[
q_j(\sigma)-q_j(\sigma')
=
P(y_{0j})-P(y'_{0j}),
\qquad j=1,2,
\]

and analogously for \(j=0\).

Expand (11), square, and integrate with respect to
\(\mu(\gamma)\mu(\alpha)\mu(\beta)\).  Exact Fourier covariance gives

\[
\boxed{
\begin{aligned}
&\int
\|F_{r,s,\lambda}\|_2^2
\,d\mu(\gamma)d\mu(\alpha)d\mu(\beta)
\\
&=
\sum_{\substack{\sigma,\sigma'\\
\ell_{\rm star}(\sigma)=\ell_{\rm star}(\sigma')}}
a_\sigma\overline{a_{\sigma'}}
\prod_{j=0}^2
\frac{
R_{P(y_{0j})-P(y'_{0j})}
}{R_0}.
\end{aligned}
}
\tag{31}
\]

This is the exact star-side norm.  No abstract copy-map bound remains.

The same-label constraint means that the three exact edge scores of
\(\sigma\),

\[
h,\ h+r,\ h+s,
\]

and those of \(\sigma'\),

\[
h',\ h'+r,\ h'+s,
\]

differ by one common exact shift

\[
\delta=h'-h.
\tag{32}
\]

Hence (31) is a **three-edge fixed-Cayley-label common-score-shift energy**.

---

## 12. Why flat Parseval would be an invalid shortcut

With flat Haar measure on the three torus frequencies, (29) would force the
three exact coordinates \(q_j\) to agree and the resulting fibre would be
bounded on the regular physical chart.

That argument cannot be used for the real switch weights.

The physical switch weight is

\[
W(t)=\frac{R_t}{U},
\]

whose Fourier measure is

\[
\widehat W(\theta)d\theta
=
\frac{R_0}{U}\,d\mu(\theta).
\tag{33}
\]

Thus replacing \(\mu\) by flat Haar would delete the exact scalar
normalization that created the hard switch in the first place.

Equation (31), not a Haar delta constraint, is the lawful star-side target.

This explains precisely why the abstract synthesis map can have norm
\(n^{1-o(1)}\): the \(\mu\)-correlations \(R_\Delta/R_0\) retain the hard
scalar directions.

---

## 13. New physical form of the remaining one-power theorem

Combining (15), (19), and (31), the double-centered short-branch problem is
now reduced to the following concrete statement.

> **Fixed-Cayley triple shift-energy target.**
> Uniformly in fixed nonzero \(r,s,s-r\), show that the physical star family
> with common Cayley labels \((A,B,C)\) has
> \[
> \sum_{\sigma,\sigma':\,\ell_{\rm star}(\sigma)=\ell_{\rm star}(\sigma')}
> |a_\sigma a_{\sigma'}|
> \prod_{j=0}^2
> \frac{
> R_{P(y_{0j})-P(y'_{0j})}
> }{R_0}
> \]
> at the target scale after the canonical scalar-principal piece is removed;
> or else force an already-paid characteristic-zero carrier.

The obstruction is no longer arbitrary score-Ceva coupling.

It is the simultaneous occurrence, on three distinct fixed Cayley-label
edge curves and with the **same exact score shift \(\delta\)**, of three
endpoint score differences whose scalar correlations \(R_\Delta\) are
jointly large.

This formulation is compatible with the existing broad exact-translation,
low-doubling, resultant, and conic-carrier tools: those tools can now be
applied to a literal three-edge physical shift-energy rather than to an
abstract operator norm.


---

## 14. Nonzero endpoint-shift fibres are subpower

Fix one star edge position \(j\) and its Cayley label \(Z_j\).

Consider two physical edge states

\[
e=(x,y),\qquad e'=(x',y')
\]

with the same retained label \(Z_j\), and define

\[
\Delta
=
P(y')-P(y).
\tag{34}
\]

Assume first

\[
\Delta\ne0.
\]

The ordinary binary cubic difference theorem gives

\[
\boxed{
\#\{(y,y')\in A^2:
P(y')-P(y)=\Delta\}
\le
M^{o(1)}.
}
\tag{35}
\]

For the non-pure cubic, on the live Cayley chart

\[
Z_j=z(x)z(y),
\]

and the one-root Cayley map \(z\) is injective.  Thus fixed \(y,Z_j\)
determines \(x\) uniquely on the chart:

\[
z(x)=Z_j z(y)^{-1}.
\]

The same holds for \(x'\).

For the pure cube the retained label is

\[
W_j=x^{-1}+y^{-1},
\]

and fixed \(y,W_j\) likewise determines \(x\) uniquely away from the
already-paid zero-root chart.

Therefore

\[
\boxed{
\#\{(e,e'):
\ell(e)=\ell(e')=Z_j,\ 
P(y')-P(y)=\Delta\}
\le
M^{o(1)}
\qquad(\Delta\ne0).
}
\tag{36}
\]

This is a global physical fibre bound; the exact edge scores are allowed to
vary.

---

## 15. A zero endpoint shift is exactly the same-base diagonal

Now suppose

\[
\Delta=0.
\]

On the fixed positive monotone tail,

\[
P(y')=P(y)
\Longrightarrow
y'=y.
\]

Faithfulness of the Cayley/reciprocal label then gives

\[
x'=x.
\]

So the two physical edge states are identical and have the same exact edge
score.

For one star edge that score is \(h+\text{fixed offset}\). Hence

\[
\boxed{
\Delta_j=0
\Longrightarrow
h'=h.
}
\tag{37}
\]

Conversely \(h=h'\) does not force the two bounded physical lifts to be
identical, but fixed exact score and fixed label have only \(O_P(1)\) lifts.

Therefore the union of all pairs in (31) for which at least one
\(\Delta_j=0\) is exactly a bounded-multiplicity same-base diagonal.

Since there are at most \(O(n^2)\) realized exact edge scores,

\[
\boxed{
\#\{(\sigma,\sigma'):
\ell_{\rm star}(\sigma)=\ell_{\rm star}(\sigma'),
\ \exists j:\Delta_j=0\}
\le
M^{o(1)}n^2.
}
\tag{38}
\]

This is the critical diagonal which a centered proof must pay separately.

---

## 16. Off-diagonal star \(\mu^3\)-energy has an exact Hölder bound

Restrict (31) to

\[
h\ne h'.
\]

By (37),

\[
\Delta_0,\Delta_1,\Delta_2\ne0.
\]

For unit-bounded physical coefficients, Hölder gives

\[
\begin{aligned}
\mathcal E_{\rm star}^{\rm off}
&\le
\prod_{j=0}^2
\left(
\sum_{\sigma,\sigma':\,h\ne h'}
\left(
\frac{R_{\Delta_j}}{R_0}
\right)^3
\right)^{1/3}.
\end{aligned}
\tag{39}
\]

By (36), for each \(j\) every fixed nonzero \(\Delta_j\) occurs with only
\(M^{o(1)}\) physical multiplicity. Hence

\[
\sum_{\sigma,\sigma':\,h\ne h'}
R_{\Delta_j}^3
\le
M^{o(1)}
\sum_{\Delta\ne0}R_\Delta^3.
\]

Thus

\[
\boxed{
\mathcal E_{\rm star}^{\rm off}
\le
M^{o(1)}
\frac{
\sum_{\Delta\ne0}R_\Delta^3
}{R_0^3}.
}
\tag{40}
\]

This is a genuine strict replacement for the abstract
\(n^{1-o(1)}\)-norm synthesis on the off-diagonal star sector.

Using

\[
\sum_\Delta R_\Delta^2=E_8(P,A)
\]

and

\[
R_\Delta\le R_0,
\]

we get

\[
\boxed{
\mathcal E_{\rm star}^{\rm off}
\le
M^{o(1)}
\frac{E_8(P,A)}{R_0^2}.
}
\tag{41}
\]

On the physical one-sign tail,

\[
R_0=n^{2+o(1)},
\]

so under a contradiction-scale hypothesis

\[
E_8(P,A)=n^{5+\delta+o(1)}
\]

the off-diagonal star energy is at most

\[
\boxed{
n^{1+\delta+o(1)}.
}
\tag{42}
\]

The uncentered same-base diagonal from (38) is of order at most
\(n^{2+o(1)}\), exactly one root power larger.

---

## 17. Structural consequence

The former star-side \(n\)-loss is now localized to one literal sector:

\[
\boxed{
h=h'.
}
\tag{43}
\]

Away from (43), the actual cubic endpoint arithmetic already supplies a
strict power improvement through (40)--(42).

Therefore the short C4 centered problem can be sharpened again.

A successful final one-power contraction does **not** need a new global
star Bessel theorem.  It only needs to show that the same-base diagonal
(43) is precisely part of the scalar-principal / already-paid ledger, or
that after the canonical scalar centering its residual contribution is
subcritical.

All genuinely off-diagonal base interactions are already controlled by the
physical nonzero endpoint-shift fibre theorem.
