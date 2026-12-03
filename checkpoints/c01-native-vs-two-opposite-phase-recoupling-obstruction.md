# C01 checkpoint — native A03 product character is not a vertex-gauge copy of the two-opposite first-B09 phase product

**Status: PROVED exact typing obstruction by a fully generic finite-field witness. Scalar eighth remains OPEN.**

The previous C01/C05 interface left one algebraic question:

> Is the native A03 product
> \[
> W_\square=-\xi\zeta
> \]
> equal to the product of the two opposite first-B09 phases
> \[
> \lambda_+\lambda_-
> \]
> up to a separable nonzero factor \(F(q)G(d)\) attached to the two original record vertices?

If yes, the already-proved same-character two-axis forward Bessel theorem would apply directly to the exact centered native variance.

The answer is **NO**.

On the generic eight-root chart there is no factorization
\[
\boxed{
W_\square(q,d)
=
F(q)G(d)\,\lambda_+(q,d)\lambda_-(q,d)
}
\tag{1}
\]
valid for all physical record pairs.

Equivalently, the quotient
\[
\boxed{
\mathfrak R(q,d)
:=
\frac{W_\square(q,d)}
{\lambda_+(q,d)\lambda_-(q,d)}
}
\tag{2}
\]
is a genuine edge-attached **recoupling scalar**, not a removable vertex gauge.

This is the first exact obstruction between the native centered-variance operator and C05's two-axis Bessel kernel.

## 1. Exact coordinates

Work with the depressed cubic
\[
P(X)=X^3+X
\]
over \(\mathbf F_{23}\).

Let a source record be
\[
q=(c,c'),
\qquad
c=(x,y),\quad c'=(x',y'),
\]
with one common nonzero row
\[
P(x)-P(y)=P(x')-P(y')=g.
\]
Let a target record be
\[
d=(d_0,d_1),
\qquad
d_0=(u,v),\quad d_1=(u',v'),
\]
with
\[
P(u)-P(v)=P(u')-P(v')=h.
\]

C05's two opposite first phases are
\[
\lambda_+
=
\frac{j_0}{k_0}\frac hg-\frac{k_0}{j_0},
\qquad
j_0=x-y,\ k_0=u-v,
\tag{3}
\]
and
\[
\lambda_-
=
\frac{k_1}{j_1}\frac gh-\frac{j_1}{k_1},
\qquad
j_1=x'-y',\ k_1=u'-v'.
\tag{4}
\]

The exact B09/A02 eight-root dictionary is
\[
U_0=(x,v),\qquad V_0=(y,u),
\]
\[
U_1=(u',y'),\qquad V_1=(v',x').
\tag{5}
\]

For the depressed cubic, use
\[
\phi(z)=3z^2.
\]
Then A03's two native switching-potential differences are
\[
\xi
=
\phi(u')+\phi(y')-\phi(x)-\phi(v),
\tag{6}
\]
\[
\zeta
=
\phi(v')+\phi(x')-\phi(y)-\phi(u),
\tag{7}
\]
and
\[
\boxed{
W_\square=-\xi\zeta.
}
\tag{8}
\]

## 2. A generic \(2\times2\) physical witness

Take the two source records
\[
q_1:
\quad
g=13,\quad
c=(12,1),\quad
c'=(8,19),
\tag{9}
\]
\[
q_2:
\quad
g=14,\quad
c=(7,8),\quad
c'=(3,20),
\tag{10}
\]
and the two target records
\[
d_1:
\quad
h=8,\quad
d_0=(10,21),\quad
d_1=(17,0),
\tag{11}
\]
\[
d_2:
\quad
h=15,\quad
d_0=(0,17),\quad
d_1=(21,14).
\tag{12}
\]

For every one of the four pairs
\[
(q_i,d_j),
\]
all eight roots are distinct, all four chord gaps are nonzero, both row
values are nonzero, both B09 first phases are nonzero, and
\[
\xi\zeta\ne0.
\]

The exact values are:

\[
\begin{array}{c|cc|cc|c}
(i,j)
&\lambda_+&\lambda_-
&\xi&\zeta
&\mathfrak R=W_\square/(\lambda_+\lambda_-)
\\ \hline
(1,1)&11&17&11&4&16\\
(1,2)&15&1&3&18&1\\
(2,1)&1&5&22&18&22\\
(2,2)&5&6&14&9&5
\end{array}
\tag{13}
\]
in \(\mathbf F_{23}\).

If (1) held, the quotient matrix
\[
(\mathfrak R(q_i,d_j))_{i,j}
\]
would have rank one multiplicatively, so necessarily
\[
\mathfrak R(q_1,d_1)\mathfrak R(q_2,d_2)
=
\mathfrak R(q_1,d_2)\mathfrak R(q_2,d_1).
\tag{14}
\]

But
\[
16\cdot5
\equiv11\pmod{23},
\]
whereas
\[
1\cdot22
\equiv22\pmod{23}.
\]
Thus
\[
\boxed{11\ne22\pmod{23},}
\tag{15}
\]
contradicting separability.

Hence (1) is false.

## 3. Structural reason: the two tensors use different pairings

The failure is not accidental.

The native A03 factors are attached to the **crossed A02 pair vertices**
\[
(U_0,U_1;V_0,V_1)
=
((x,v),(u',y');(y,u),(v',x')).
\tag{16}
\]

By contrast, C05's two-axis phase product is built from the two original
record chord axes
\[
((x,y),(x',y')),\qquad
((u,v),(u',v')).
\tag{17}
\]

Thus the two character arguments are two different recouplings of the same
eight physical roots.

The existing statement

> native product character = A03/B09 character

is still correct at the level of the **one physical character variable**.
What fails is the stronger statement that the native character argument can
be replaced by the product of the two opposite **first** B09 phase arguments
using only separable vertex gauges.

So there is no contradiction with the earlier character-typing audit.

## 4. Exact corrected factorization target

C05 proves
\[
\lambda_+\lambda_-
=
F_0(q)G_0(d)
\,(s_0-r_0)(r_1-s_1),
\tag{18}
\]
with \(F_0,G_0\) nonzero vertex factors.

Therefore the native character may be written exactly as
\[
\boxed{
\chi(W_\square)
=
\chi(F_0(q))\chi(G_0(d))
\chi(s_0-r_0)\chi(r_1-s_1)
\chi(\mathfrak R(q,d)).
}
\tag{19}
\]

The first two factors are removable vertex gauges.

The next three factors show the precise live middle kernel:
\[
\boxed{
K_\chi(q,d)
=
\chi(s_0-r_0)\,
\chi(r_1-s_1)\,
\chi(\mathfrak R(q,d)).
}
\tag{20}
\]

The previously proved two-axis forward Bessel theorem controls (20) only
when the final recoupling factor is absent, or when it can be absorbed into
a legitimate target-attached orthogonal coordinate.

## 5. Consequence for proof routing

Do **not** claim that c01-same-character-two-axis-forward-bessel already
bounds the native centered variance.

The exact remaining question is now:

> after fixing a source record \(q\) and retaining the target vertex
> coordinate \(s_1(d)\), understand the combined one-character label
> \[
> \boxed{
> L_q(d)
> =
> (s_0(d)-r_0(q))\,\mathfrak R(q,d).
> }
> \tag{21}
> \]

Indeed the other difference
\[
r_1(q)-s_1(d)
\]
is a common scalar unit on one \(s_1\)-block.

If one proves the genuine weighted fibre bound
\[
\sup_{q,\sigma,\rho}
\sum_{\substack{d:\ s_1(d)=\sigma\\L_q(d)=\rho}}
b_d
\le n^{-1+o(1)},
\tag{22}
\]
then the same one-character Bessel proof goes through verbatim and yields
the missing forward \(n^{-1+o(1)}\) gain for the **actual native**
nonprincipal kernel.

This target uses no second character and no edge-label direct sum.

## 6. Highest-value successor

Compute \(L_q(d)\) explicitly in the eight physical roots and classify its
fixed-\((q,s_1,L)\) fibre.

There are two possible outcomes:

1. **bounded/subpower physical fibre:** combine with the original
   row-normalized atom mass to prove (22), closing the forward native
   replication;
2. **growing fibre:** identify its algebraic component and test it against
   the A08 linear matching controls.  That component is then the true
   recoupling obstruction, replacing the false separable typing shortcut.

No global STATUS.md / HANDOFF.md edit is made.
