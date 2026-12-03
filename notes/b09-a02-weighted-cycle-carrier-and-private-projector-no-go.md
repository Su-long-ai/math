# B09/A02 weighted cycle carrier — dyadic row mass survives packing, but a per-target attached cycle gives no projector gain

**Status: PROVED weighted carrier extraction + PROVED attached-cycle projector no-go. Scalar eighth remains OPEN.**

The previous checkpoint places the full two-transition B09 coefficient
correctly once a genuine graph-gap Fourier projector is present.

The remaining C05/C01 issue is whether the high-fan scalar source can be
moved to a closed physical carrier **without losing the original row
weights**.

There are two separate questions:

1. does existing unweighted A05/Janzer cycle packing preserve enough of the
   original \(1/N_g\) record mass?
2. once cycles are available, may one attach a private cycle to each target
   record and charge the graph-gap \(p^{-1}\) projector inside the
   single-transition scalar transform?

The answers are:

1. **yes**, after the standard dyadic localization in \(N_g\);
2. **no**, a privately attached cycle makes the auxiliary Fourier phase
   target-dependent and exactly cancels the distinguished target gap.

So the weighted carrier itself is available. The remaining theorem must use
a genuine **multiedge closed-word contraction**, not a one-edge transform
decorated by a target-specific cycle.

## 1. True row-normalized record mass

Fix one genuine first prime \(p\) and one exact nonzero hard level \(t\).

Let
\[
C_g(t)
\]
be the number of cleaned physical records using original row \(g\), and let
\[
N_g
\]
be the original row population.

Use the unnormalized row mass
\[
\boxed{
A_t
=
\sum_g\frac{C_g(t)}{N_g}.
}
\tag{1}
\]
The corresponding normalized record-vertex mass is \(n^{-2}A_t\).

On the hard branch already isolated in main,
\[
\boxed{
A_t\ge n^{1+\delta-o(1)}
}
\tag{2}
\]
for some fixed \(\delta>0\).

A01's fixed-translation theorem also gives uniformly
\[
\boxed{
\frac{C_g(t)}{N_g}
\le
M^{o(1)}.
}
\tag{3}
\]

All first-prime/B09-generic exceptional sectors which contain only
\(n^{1+o(1)}\) records are negligible relative to (2), so they may be
deleted before the argument below.

## 2. Dyadic row localization preserves the true mass

Partition active rows by
\[
G\le N_g<2G,
\qquad
G=2^j.
\]
There are only \(O(\log n)\) nonempty dyadic blocks.

Put
\[
A_{t,G}
=
\sum_{\substack{g\\G\le N_g<2G}}
\frac{C_g(t)}{N_g}.
\tag{4}
\]
For some \(G\),
\[
\boxed{
A_{t,G}
\ge
\frac{A_t}{O(\log n)}
=
n^{1+\delta-o(1)}.
}
\tag{5}
\]

Let
\[
E_G
=
\sum_{\substack{g\\G\le N_g<2G}}C_g(t)
\tag{6}
\]
be the number of physical records in this block.

Since every record has weight between \(1/(2G)\) and \(1/G\),
\[
\frac{E_G}{2G}
\le
A_{t,G}
\le
\frac{E_G}{G}.
\]
Hence
\[
\boxed{
G A_{t,G}
\le
E_G
\le
2G A_{t,G}.
}
\tag{7}
\]
In particular
\[
\boxed{
E_G\ge n^{1+\delta-o(1)}.
}
\tag{8}
\]

Thus one true dyadic row block is already superlinear as an **unweighted
physical record family**, while still retaining a subpower fraction of the
original row-normalized mass.

## 3. Existing physical cycle extraction may be applied inside the block

Apply the standard role-colouring and divisor-multiplicity thinning from the
A05/heavy-fibre cycle theorem to the records counted by \(E_G\).

All restrictions are recordwise, so the following provenance survives:

- the same exact level \(t\);
- the same genuine first prime \(p\);
- the dyadic original row block \(N_g\asymp G\);
- B09-generic nonzero charts;
- any already-fixed A02/B03 finite code or primitive determinant packet;
- physical root membership.

After an \(M^{o(1)}\) thinning, obtain a simple physical graph with
\[
E'_G\ge M^{-o(1)}E_G
\tag{9}
\]
edges.

Choose one fixed integer
\[
k>2/\delta.
\tag{10}
\]
Then
\[
n^{1+1/k}=o(E'_G).
\]

Repeatedly apply the bounded-conflict Janzer cycle extraction and delete the
edges of each selected cycle. Continue until the remaining graph falls
below the \(C_k n^{1+1/k}\) threshold.

The total leftover edge count is \(o(E'_G)\), so the union
\[
\mathcal E_{\rm cyc}
\]
of the extracted edge-disjoint bounded-length physical cycles satisfies
\[
\boxed{
|\mathcal E_{\rm cyc}|
\ge
M^{-o(1)}E_G.
}
\tag{11}
\]

Each individual cycle is simple on the required physical roots and retains
the existing rainbow/conflict palette.

## 4. The cycle carrier preserves row-normalized weight

Every retained edge still lies in the same dyadic block
\[
G\le N_g<2G.
\]
Therefore
\[
\sum_{e\in\mathcal E_{\rm cyc}}\frac1{N_{g(e)}}
\ge
\frac{|\mathcal E_{\rm cyc}|}{2G}.
\]
Using (7) and (11),
\[
\boxed{
\sum_{e\in\mathcal E_{\rm cyc}}\frac1{N_{g(e)}}
\ge
M^{-o(1)} A_{t,G}
=
n^{1+\delta-o(1)}.
}
\tag{12}
\]

After the usual vertex normalization this is
\[
\boxed{
\sum_{e\in\mathcal E_{\rm cyc}}
\frac1{n^2N_{g(e)}}
\ge
n^{-1+\delta-o(1)}.
}
\tag{13}
\]

So the A05/Janzer packing is not merely an unweighted support statement:
after dyadic row localization it retains the true original row-normalized
mass at the exponent level.

No replacement of \(N_g\) by graph degree or crossed-row population occurs.

## 5. Cross-row covariance mass also survives the dyadic carrier

For the retained cycle-covered record set write
\[
a_g
=
\frac{\#\{e\in\mathcal E_{\rm cyc}:g(e)=g\}}{N_g}
\]
and
\[
W=\sum_g a_g.
\]
By (12),
\[
W\ge n^{1+\delta-o(1)}.
\tag{14}
\]

Since this is a subset of the original exact-\(t\) records, (3) gives
\[
a_g\le M^{o(1)}.
\]
Hence the same-row diagonal is
\[
\sum_g a_g^2
\le
(\max_g a_g)W
\le
M^{o(1)}W.
\]
Compared with \(W^2\),
\[
\boxed{
\sum_g a_g^2
=
o(W^2).
}
\tag{15}
\]

Therefore the positive cross-row pair mass on the cycle-covered subset is
\[
\boxed{
\sum_{g\ne h}a_ga_h
=
W^2(1-o(1)).
}
\tag{16}
\]

On the C08 hard-level branch, the existing shared-root-light estimate has a
fixed power saving. Since the dyadic/Janzer thinning above costs only
\(n^{o(1)}\), that power saving survives the restriction. Thus the
endpoint-disjoint cross-row covariance mass remains of order \(W^2\) on the
same carrier.

At the fully normalized covariance level this means
\[
n^{-4}W^2
\]
with the original \(1/(N_gN_h)\) product, exactly as required.

## 6. Why “attach one private cycle to every target” is not a valid projector argument

The weighted carrier theorem above does **not** yet give a \(p^{-1}\) saving
to each isolated covariance atom.

Suppose a target record \(d\) lies on a chosen closed physical cycle.
Orient the cycle so its distinguished edge contributes graph gap
\[
r(d).
\]
Let the sum of the other oriented cycle gaps be
\[
R_{\rm aux}(d).
\]
Cycle closure says
\[
\boxed{
r(d)+R_{\rm aux}(d)=0.
}
\tag{17}
\]

It is tempting to insert
\[
1
=
\frac1p
\sum_{\xi}
e_p(\xi[r(d)+R_{\rm aux}(d)])
\tag{18}
\]
and feed the factor \(e_p(\xi r(d))\) to the one-transition B09 transform.

But if the cycle assigned to \(d\) depends on \(d\), then
\[
e_p(\xi R_{\rm aux}(d))
\]
is also a target-dependent factor. Hiding it in the coefficient produces a
coefficient which depends simultaneously on \(d\) and \(\xi\).

Using (17),
\[
e_p(\xi r(d))e_p(\xi R_{\rm aux}(d))=1
\tag{19}
\]
for every target separately.

Thus the \(\xi\)-average in (18) is a pointwise identity and creates no
orthogonality between different target gaps.

Equivalently, if
\[
a^{(\xi)}_d
=
a_d\,e_p(\xi R_{\rm aux}(d)),
\]
then
\[
a^{(\xi)}_d e_p(\xi r(d))=a_d,
\]
so the apparent graph-gap Fourier family is constant in \(\xi\).

Therefore:

\[
\boxed{
\text{target-specific attached cycle}
\;\not\Rightarrow\;
p^{-1}\text{ single-edge gain}.
}
\tag{20}
\]

This is the exact projector analogue of the earlier self-quotient Mellin
no-go.

## 7. The correct remaining use of the cycle carrier

The graph-gap projector must be used while the different edges of one closed
word remain **separate operator factors**.

For a genuine cycle
\[
e_1,\ldots,e_{2k},
\]
insert
\[
1
=
\frac1p
\sum_\xi
\prod_i e_p(\xi\varepsilon_i r(e_i)).
\tag{21}
\]
The factor on one edge may then be combined with its literal B09 character,
while the remaining Fourier factors stay attached to their own physical
edge variables until the multiedge contraction is performed.

They must not first be collapsed into a target-dependent scalar coefficient.

The new two-transition Hilbert-unitary placement checkpoint already shows
that, **inside one edge factor**, the opposite crossed B09 transition and
the exact carry phases cost no norm and preserve the original
\(1/(N_gN_h)\) measure.

Hence the next operator target is now exact:

> prove a cycle-level Schatten/trace or square-function inequality in which
> one shared graph-gap frequency is distributed over the separate physical
> cycle edges, and on at least one edge the all-target-row
> shared-character theorem supplies the \(5/p\) local energy bound.

The carrier weight needed for such an argument is available by (12)--(16).
What remains is the multiedge contraction, not weighted extraction.
