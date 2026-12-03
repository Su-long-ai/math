# C01 audit — universal \(\Delta_2\) is pre-supplied, but post-theta avoidance is still invalid

**Status: PROVED proof-order obstruction. Scalar eighth remains OPEN.**

The previous checkpoint proves that the live two-edge Jacobian exceptional
surface is one universal irreducible bounded-degree condition
\[
R(B_1,L_1,B_2,L_2)=0.
\]

Because \(R\) is known before the hard level and before any return value is
selected, it is eligible in principle for B03/C06 hypersurface avoidance.

However one must distinguish two statements:

1. **sequential pre-extraction avoidance:** at each path extension there are
   \(n^{\gamma-o(1)}\) choices, so a nonzero bounded-degree condition removes
   only \(O(1)\) endpoint choices and can be avoided;
2. **post-theta deletion:** after a common-boundary theta is already chosen,
   one keeps only the arms with \(R\ne0\).

Only the first statement is proved by B03/C06.

The second is false in general, even when

- every anchor slice of the polynomial is nonzero;
- the arms use distinct middle anchors;
- the exact turn colour is injective;
- every fixed turn has multiplicity one.

Thus the universal factorization does not by itself close the shortest theta.

---

## 1. Minimal exact countermodel

Let the middle-anchor set be
\[
X=\{1,\ldots,L\}.
\]

Use a two-coordinate abstract shortest-path code
\[
(x,D)
\]
and the fixed nonzero polynomial
\[
\boxed{
F(x,D)=D-x.
}
\tag{1}
\]

For every anchor \(x\), the slice
\[
F(x,D)=D-x
\]
is a nonzero polynomial in \(D\).  No anchor makes the whole code slice
identically zero.

Now choose exactly one theta arm at each middle anchor, with code
\[
\boxed{
(x,D_x)=(x,x).
}
\tag{2}
\]

Then

- all middle anchors are distinct;
- all turn values \(D_x\) are distinct;
- each fixed \(D\) occurs once;
- nevertheless every arm satisfies
  \[
  F(x,D_x)=0.
  \]

Therefore a root-private theta with a near-injective turn colour can lie
**entirely** on one fixed nonzero bounded-degree hypersurface.

Adding a dummy \(Q=1\) gives the same example in the actual three-coordinate
shortest-path code:
\[
F(X_1,D,Q)=D-X_1.
\]

---

## 2. Why C06 anchor-augmented avoidance does not contradict the model

C06's theorem works before the path is completed.

For a fixed anchor and fixed partial path, the next physical endpoint varies
through
\[
n^{\gamma-o(1)}
\]
choices.  A nonzero polynomial on the turn curve forbids only \(O(1)\) of
those choices, so the extension can be chosen outside the hypersurface.

After a common-boundary theta has already been extracted, this branching is
gone.  Internal root-private arms may contribute only one completed code
point per middle anchor.

At that stage, knowing that
\[
F(x,\cdot)\not\equiv0
\]
does not stop the unique chosen point from being a zero of \(F\).

Thus the quantifiers are:

\[
\boxed{
\text{avoid during extension}
\ne
\text{delete after theta extraction}.
}
\tag{3}
\]

---

## 3. Application to the universal two-edge Jacobian factor

Let
\[
\mathcal N_R(X_0,X_2,X_1,D,Q)
\]
be the bounded-degree field norm obtained by pulling the universal live factor
\[
R(B_1,L_1,B_2,L_2)
\]
through C02's irreducible 18-sheet shortest-path decoder.

The previous checkpoint gives
\[
\mathcal N_R\not\equiv0
\]
on the generic physical path variety.

For a **fixed** common boundary
\[
(X_0,X_2),
\]
the bad shortest-theta arms satisfy
\[
\mathcal N_{R;X_0,X_2}(X_1,D,Q)=0.
\]

Even if this sliced polynomial is nonzero for every live boundary pair, the
countermodel above shows that a pre-existing theta may still have all of its
one-per-anchor arms on that zero set.

So the statement

> "\(R\) is universal and nonzero, therefore most existing theta arms have
> \(R\ne0\)"

is not justified.

---

## 4. Exact valid successors

There are now only two safe ways to exploit the universal \(R\).

### A. Put \(R\) into the path conflict system **before** theta extraction

One must prove a global length-two path count showing that deleting
\[
R=0
\]
still leaves enough root-private paths for the same common-boundary theta
extraction.

This requires controlling \(R=0\) while the terminal graph boundary is
still variable.  The current fixed-boundary C02 decoder does not by itself
give that count.

### B. Replace Jacobian avoidance by a path colour with a global local-fibre theorem

If one finds an exact invariant \(\mathcal C(P)\) such that
\[
\boxed{
\text{fixed one graph boundary}
+
\mathcal C(P)
\Longrightarrow
M^{o(1)}
\text{ paths}
}
\]
**without excluding \(R=0\)**, then any polynomial theta is automatically
rainbow in \(\mathcal C\) up to subpower multiplicity.

The generic exact composite germ has this property only on \(R\ne0\); the
exceptional factor is exactly what remains.

A second exact branch germ / higher branch-asymptotic invariant is therefore
a natural next target: it may restore finite factorization on the
\(R=0\) divisor without any post-selection avoidance.

---

## 5. Route decision

Do not spend another pass merely proving that \(R\) is nonzero or that its
fixed-boundary pullback is a proper hypersurface.  Both facts are already
insufficient after theta extraction.

The next high-value algebraic question is:

> does adding one exact invariant from a second B04 branch make the
> two-edge factorization map finite **also on the universal divisor
> \(R=0\)**?

If yes, the shortest theta obtains a globally locally-bounded exact path
colour and the proof-order obstruction disappears.

If not, the failed rank locus identifies the genuinely persistent
factorization family to classify arithmetically.

No global STATUS.md or HANDOFF.md edit is made.
