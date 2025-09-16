<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class MessageController extends Controller
{
    public function index()
    {
        return Message::with('user')->latest()->take(50)->get();
    }   
    public function store(Request $request)
    {
        $message = auth()->user()->messages()->create([
            'content' => $request->content,
            'user' => $request->user()->name,
        ]);

        broadcast(new MessageSent($message))->toOthers();

        return ['status' => 'Message Sent!'];
    }

}
